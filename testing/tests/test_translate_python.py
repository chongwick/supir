from pathlib import Path

import pytest

from nodes.program import Program
from nodes.validate import validate
from translation import python
from translation.errors import TranslationError

CASES = {
    "literals": (
        "x = 1\ny = 1.5\nz = 'hi'\nb = b'by'\nt = True\nn = None\ne = ...\n",
        "Literal VarRef",
    ),
    "collections": (
        "a = [1, 2, 3]\nd = {'k': 1}\ns = {1, 2}\np = (1, 2)\nx = a[0]\na[1] = 9\n",
        "ArrayLit MapLit PySet PyTuple Index IndexStore",
    ),
    "operators": (
        "a = 5\nb = a + 2 * 3\nc = -a\nq = a and b or 0\nr = a < b <= c\n",
        "BinaryOp UnaryOp Assign",
    ),
    "branches": (
        "x = 1\nif x > 0:\n    y = 1\nelif x < 0:\n    y = 2\nelse:\n    y = 3\nz = y if x else 0\n",
        "If ElseIf Else Ternary",
    ),
    "loops": (
        "t = 0\nfor i in range(3):\n    t += i\nelse:\n    t = -1\nwhile t < 0:\n    t += 1\n",
        "ForEach While Assign Call",
    ),
    "functions": (
        "def f(a, b=2, *c, d, **e):\n    return a + b\n\ng = lambda x: x * 2\nf(1, d=3)\n",
        "Func Closure Param Return Call",
    ),
    "comprehensions": (
        "xs = [i * i for i in range(5) if i % 2 == 0]\n"
        "ys = {i for i in xs}\nzs = {i: i for i in xs}\n",
        "ForEach IndexStore MethodCall If ArrayLit PySet MapLit",
    ),
    "classes": (
        "class A:\n    kind = 1\n    def __init__(self, n):\n        self.n = n\n\n"
        "    def get(self):\n        return self.n\n\nclass B(A):\n    pass\n\na = A(5)\n",
        "Class Method PropSet PropGet Return Param Call",
    ),
    "exceptions": (
        "try:\n    x = 1\nexcept ValueError as e:\n    x = 2\n"
        "except (TypeError, KeyError):\n    x = 3\nelse:\n    x = 4\nfinally:\n    x = 5\n"
        "raise RuntimeError('no')\n",
        "Try Catch Finally Throw",
    ),
    "context_managers": (
        "with open('f') as h:\n    data = h\n\ndel data\nassert h, 'msg'\n",
        "Try Finally MethodCall Unset If Throw New",
    ),
    "fstrings_walrus": (
        "n = 5\ns = f'n={n} sq={n * n!r}'\nif (m := n + 1) > 3:\n    print(m)\n",
        "StrInterp Call If",
    ),
    "subscript_slice": (
        "a = [1, 2, 3, 4]\nx = a[1:3]\ny = a[::2]\na[0] += 10\n",
        "Index Call IndexStore",
    ),
    "generators_async": (
        "def gen():\n    yield 1\n    yield from [2, 3]\n\nasync def af():\n    await gen()\n",
        "GenYield Await Func",
    ),
    "unpacking": (
        "a, b = 1, 2\n(c, *d, e) = [1, 2, 3, 4]\no = object()\no.x, o.y = 7, 8\n",
        "Destructure PyTuple Index PropSet",
    ),
    "scopes": (
        "x = 0\n\ndef outer():\n    global x\n    x = 5\n\n    def inner():\n"
        "        nonlocal y\n        y = 1\n    y = 0\n    inner()\n\nouter()\n",
        "Func Call Assign",
    ),
    "augmented": (
        "s = 'a'\ns *= 3\nk = 10\nk //= 3\nk @= k\n",
        "Assign Call",
    ),
}

OPAQUE_FREE = set(CASES) - {"augmented"}


def build(tmp_path, text):
    path = tmp_path / "case.py"
    path.write_text(text)
    return python.translate(str(path))


def of_kind(program, kind):
    return [program.nodes[n] for n in sorted(program.nodes) if program.nodes[n].KIND == kind]


@pytest.mark.parametrize("name", sorted(CASES))
def test_case_builds_and_validates(name, tmp_path):
    source, expected = CASES[name]
    program = build(tmp_path, source)
    assert validate(program) == []
    assert program.origin == "python"
    kinds = {node.KIND for node in program.nodes.values()}
    assert set(expected.split()) <= kinds, sorted(kinds)
    assert Program.loads(program.dumps()) == program


@pytest.mark.parametrize("name", sorted(OPAQUE_FREE))
def test_common_surface_has_no_opaque(name, tmp_path):
    source, _ = CASES[name]
    program = build(tmp_path, source)
    assert of_kind(program, "Opaque") == []


def test_tuple_and_set_are_dialect_nodes(tmp_path):
    program = build(tmp_path, "p = (1, 2)\ns = {3, 4}\n")
    assert len(of_kind(program, "PyTuple")) == 1
    assert len(of_kind(program, "PySet")) == 1


def test_generator_and_async_flags_are_set(tmp_path):
    program = build(tmp_path, "def gen():\n    yield 1\n\nasync def af():\n    return 1\n")
    funcs = {n.attrs["name"]: n for n in of_kind(program, "Func")}
    assert funcs["gen"].attrs["generator"] is True
    assert funcs["af"].attrs["async"] is True


def test_keyword_arguments_keep_their_names(tmp_path):
    program = build(tmp_path, "def f(a, b):\n    return a\n\nf(1, b=2)\n")
    call = next(n for n in of_kind(program, "Call") if n.attrs["name"] == "f")
    assert call.attrs["arg_names"] == [None, "b"]


def test_constructor_method_is_named(tmp_path):
    program = build(tmp_path, "class C:\n    def __init__(self):\n        self.v = 1\n")
    method = of_kind(program, "Method")[0]
    assert (method.attrs["role"], method.attrs["name"]) == ("constructor", "__constructor")


def test_unsupported_statement_becomes_opaque(tmp_path):
    program = build(tmp_path, "x = 1\nmatch x:\n    case 1:\n        y = 2\n    case _:\n        y = 3\n")
    opaque = of_kind(program, "Opaque")
    assert len(opaque) == 1
    assert opaque[0].attrs["lang"] == "python"
    assert "match" in opaque[0].attrs["text"]


def test_chained_comparison_short_circuits(tmp_path):
    program = build(tmp_path, "a = 1\nb = 2\nc = 3\nr = a < b < c\n")
    assert len(of_kind(program, "If")) >= 1
    assert len(of_kind(program, "BinaryOp")) >= 2


@pytest.mark.parametrize("text", ["def broken(\n", "", "match 1:\n    case 1: pass\n"])
def test_untranslatable_files_raise(tmp_path, text):
    with pytest.raises(TranslationError):
        build(tmp_path, text)


def test_missing_file_raises():
    with pytest.raises(TranslationError):
        python.translate("/no/such/file.py")


def test_translation_is_deterministic(tmp_path):
    source = CASES["classes"][0]
    assert build(tmp_path, source).dumps() == build(tmp_path, source).dumps()


def test_command_line(capsys, tmp_path):
    path = tmp_path / "prog.py"
    path.write_text("x = 1\nprint(x)\n")
    assert python.main([str(path)]) == 0
    assert Program.loads(capsys.readouterr().out).origin == "python"
    directory = tmp_path / "seeds"
    directory.mkdir()
    (directory / "one.py").write_text("a = [1, 2]\nb = a[0]\n")
    assert python.main(["--measure", str(directory), "--sample", "1"]) == 0
    assert "translated and valid: 1 (100.0%)" in capsys.readouterr().out


def test_parser_helper_has_no_comments():
    lines = Path(python.PARSER).read_text().splitlines()
    assert not [line for line in lines if line.lstrip().startswith("#") or " # " in line]
