import ast
import random
import subprocess
from pathlib import Path

import pytest

from lifting.base import missing_emitters
from lifting.degrade import prepare
from lifting.python import Emitter, lift_program, quote, quote_bytes
from nodes.ops import BINARY, OPS
from nodes.program import Program
from nodes.validate import validate
from translation.builder import Builder

ROOT = Path(__file__).resolve().parents[2]
FIXTURES = sorted((ROOT / "testing" / "fixtures" / "ir").glob("*.json"))
WORK = ROOT / "testing" / "data" / "work" / "lift_python"


@pytest.fixture(scope="module", autouse=True)
def work():
    WORK.mkdir(parents=True, exist_ok=True)


def store(name, text):
    path = WORK / f"{name}.py"
    path.write_text(text, encoding="utf-8")
    return path


def valid(text):
    ast.parse(text)
    compile(text, "<lift>", "exec")


def run(path, timeout=15):
    return subprocess.run(["python3", str(path)], capture_output=True, timeout=timeout,
                          stdin=subprocess.DEVNULL)


def execute(name, program):
    assert validate(program) == []
    text = lift_program(program)
    valid(text)
    return run(store(name, text))


def output(name, program):
    result = execute(name, program)
    assert result.returncode == 0, result.stderr.decode()
    return result.stdout.decode().splitlines()


def show(b, *nids):
    return b.emit(b.data("Print", nids, newline=True))


def binary(b, op, left, right):
    return b.data("BinaryOp", (left, right), op=op)


def branch(b, op, name, value, fill):
    with b.body(b.control("If", (binary(b, op, b.lookup(name), b.literal(value)),))):
        fill()


def counted_for(b, name, limit, fill):
    head = b.control("For")
    with b.body(head):
        with b.body(head, role="init"):
            b.bind(name, b.literal(0))
        with b.body(head, role="cond"):
            cond = binary(b, "lt", b.lookup(name), b.literal(limit))
        b.set_operands(head, (cond,))
        with b.body(head, role="step"):
            b.emit(b.data("UpdateOp", (b.lookup(name),), op="post_inc"))
        fill()
    return head


def test_every_kind_has_an_emitter():
    assert missing_emitters(Emitter()) == []


def test_every_operator_is_spelled():
    assert all(Emitter().spell_op(op) for op in OPS)


@pytest.mark.parametrize("path", FIXTURES, ids=lambda p: p.stem)
def test_prepared_fixture_is_valid_python_and_stable(path):
    prepared = prepare(Program.load(path), "python", None, random.Random(5))
    text = lift_program(prepared)
    valid(text)
    again = lift_program(prepare(Program.load(path), "python", None, random.Random(5)))
    assert text == again


def test_one_emitter_serves_many_programs():
    from lifting.base import lift
    emitter = Emitter()
    for path in FIXTURES:
        prepared = prepare(Program.load(path), "python", None, random.Random(5))
        assert lift(prepared, "python", emitter)


TEXTS = ("", "plain", "\"q\" 'q'", "back\\slash", "\tc\0d\x1b\x7f",
         "caf\u00e9 \u2603 \U0001f600", "tab\there")


def test_string_escaping_round_trips():
    b = Builder("python")
    for text in TEXTS:
        show(b, b.literal(text))
    found = output("strings", b.finish())
    assert found == list(TEXTS)


def test_quote_helpers_are_valid_literals():
    raw = "".join(map(chr, range(256)))
    assert ast.literal_eval(quote(raw)) == raw
    assert ast.literal_eval(quote_bytes(raw)) == raw.encode("latin-1")
    assert ast.literal_eval(quote(chr(0xD800) + "z"))[1] == "z"


ANSWERS = ["17", "7", "60", "2.4", "2", "248832", "17", "False", "True", "False", "True",
           "False", "False", "True", "True", "1", "5", "12", "False", "4", "13", "9",
           "384", "0", "0", "12"]


def test_binary_operators():
    b = Builder("python")
    b.bind("a", b.literal(12))
    b.bind("b", b.literal(5))
    for op in BINARY:
        show(b, binary(b, op, b.lookup("a"), b.lookup("b")))
    assert output("binary", b.finish()) == ANSWERS


def test_unary_and_update_operators():
    b = Builder("python")
    b.bind("a", b.literal(12))
    for op in ("not", "bit_not", "neg", "pos"):
        show(b, b.data("UnaryOp", (b.lookup("a"),), op=op))
    for op in ("pre_inc", "pre_dec", "post_inc", "post_dec"):
        b.bind("n", b.literal(12))
        show(b, b.data("UpdateOp", (b.lookup("n"),), op=op), b.lookup("n"))
    assert output("unary", b.finish()) == \
        ["False", "-13", "-12", "12", "13 13", "11 11", "12 13", "12 11"]


def test_control_flow_and_tuples():
    b = Builder("python")
    b.bind("total", b.literal(0))
    counted_for(b, "i", 5, lambda: b.bind(
        "total", b.data("Assign", (b.lookup("i"), b.lookup("total")), op="add")))
    show(b, b.lookup("total"))
    show(b, b.data("PyTuple", (b.literal(1), b.literal(2))))
    show(b, b.data("PySet", (b.literal(7), b.literal(7))))
    show(b, b.data("Ternary", (b.literal(True), b.literal("yes"), b.literal("no"))))
    assert output("control", b.finish()) == ["10", "(1, 2)", "{7}", "yes"]


def test_for_step_runs_after_continue():
    b = Builder("python")

    def fill():
        branch(b, "eq", "i", 1, lambda: b.jump("Continue"))
        branch(b, "eq", "i", 3, lambda: b.jump("Break"))
        show(b, b.lookup("i"))

    counted_for(b, "i", 9, fill)
    show(b, b.literal("end"), b.lookup("i"))
    assert output("for_next", b.finish()) == ["0", "2", "end 3"]


@pytest.mark.parametrize("kind,wanted", (
    ("Break", ["0 0", "1 0", "end 1 1"]),
    ("Continue", ["0 0", "1 0", "2 0", "end 3 1"]),
))
def test_nested_jump_levels(kind, wanted):
    b = Builder("python")

    def line(first):
        show(b, b.data("StrInterp", (b.lookup("i"), b.lookup("j")), parts=[first, None, " ", None]))

    def inner():
        def leave():
            if kind == "Continue":
                b.jump("Continue", level=2)
            else:
                branch(b, "eq", "i", 1, lambda: b.jump("Break", level=2))
                b.jump("Break")

        branch(b, "eq", "j", 1, leave)
        line("")

    counted_for(b, "i", 3, lambda: counted_for(b, "j", 3, inner))
    line("end ")
    assert output(f"levels_{kind}", b.finish()) == wanted


def test_while_and_do_while_continue_checks_condition():
    b = Builder("python")
    b.bind("n", b.literal(0))
    head = b.control("DoWhile")
    with b.body(head):
        b.emit(b.data("UpdateOp", (b.lookup("n"),), op="pre_inc"))
        branch(b, "eq", "n", 2, lambda: b.jump("Continue"))
        show(b, b.lookup("n"))
        with b.body(head, role="cond"):
            cond = binary(b, "lt", b.lookup("n"), b.literal(3))
        b.set_operands(head, (cond,))
    assert output("do_while", b.finish()) == ["1", "3"]


def test_function_recursion_and_closure():
    b = Builder("python")
    fact = b.control("Func", name="fact")
    b.declare_func("fact", fact)
    with b.body(fact):
        b.param(fact, "n")
        base = binary(b, "le", b.lookup("n"), b.literal(1))

        def again():
            less = binary(b, "sub", b.lookup("n"), b.literal(1))
            return binary(b, "mul", b.lookup("n"), b.call("fact", (less,)))

        b.jump("Return", (b.select(base, lambda: b.literal(1), again),))
    show(b, b.call("fact", (b.literal(5),)))
    adder = b.control("Closure")
    with b.body(adder):
        b.param(adder, "x")
        b.jump("Return", (binary(b, "mul", b.lookup("x"), b.literal(2)),))
    b.bind("f", adder)
    show(b, b.data("Call", (b.lookup("f"), b.literal(21)), dynamic=True))
    assert output("function", b.finish()) == ["120", "42"]


def test_class_and_methods():
    b = Builder("python")
    head = b.control("Class", (b.literal(0),), name="Counter", props=[
        {"name": "n", "member": "instance", "visibility": "public", "default": 0}])
    b.declare_class("Counter", head)
    with b.body(head):
        init = b.control("Method", (), (head,), name="__constructor", role="constructor")
        with b.body(init):
            b.param(init, "start", default=b.literal(1))
            me = b.data("VarRef", scope="self", name="self")
            b.emit(b.data("PropSet", (me, b.lookup("start")), name="n"))
        bump = b.control("Method", (), (head,), name="bump")
        with b.body(bump):
            me = b.data("VarRef", scope="self", name="self")
            b.emit(b.data("PropSet", (me, b.literal(2)), name="n", op="add"))
            b.jump("Return", (b.data("PropGet", (me,), name="n"),))
    b.bind("c", b.new("Counter", (b.literal(3),)))
    show(b, b.data("MethodCall", (b.lookup("c"),), name="bump"))
    assert output("klass", b.finish()) == ["5"]


def test_try_except_finally():
    b = Builder("python")
    head = b.control("Try")
    with b.body(head):
        b.jump("Throw", (b.new("ValueError", (b.literal("boom"),)),))
    caught = b.control("Catch", (), (head,), types=["ValueError"])
    with b.body(caught):
        b.param(caught, "e", role="exception")
        show(b, b.data("PropGet", (b.lookup("e"),), name="args"))
    with b.body(b.control("Finally", (), (head,))):
        show(b, b.literal("done"))
    assert output("try", b.finish()) == ["('boom',)", "done"]


def test_switch_falls_through():
    b = Builder("python")
    b.bind("list", b.data("ArrayLit", [b.literal(v) for v in (1, 2, 3)]))
    head = b.control("ForEach", (b.lookup("list"),))
    with b.body(head):
        b.param(head, "x", role="value")
        switch = b.control("Switch", (b.lookup("x"),))
        with b.body(switch):
            with b.body(b.control("Case", (b.literal(1),), (switch,))):
                show(b, b.literal("one"))
            with b.body(b.control("Case", (b.literal(2),), (switch,))):
                show(b, b.literal("two"))
                b.jump("Break")
            with b.body(b.control("Default", (), (switch,))):
                show(b, b.literal("other"))
    assert output("switch", b.finish()) == ["one", "two", "two", "other"]


def test_generator_and_opaque():
    b = Builder("python")
    gen = b.control("Func", name="gen", generator=True)
    b.declare_func("gen", gen)
    with b.body(gen):
        b.emit(b.data("GenYield", (b.literal(1),)))
        b.emit(b.data("GenYield", (b.literal(2),)))
    head = b.control("ForEach", (b.call("gen"),))
    with b.body(head):
        b.param(head, "v", role="value")
        show(b, b.lookup("v"))
    b.opaque("print(4 * 2)\n")
    assert output("generator", b.finish()) == ["1", "2", "8"]


def test_command_line():
    prepared = prepare(Program.load(FIXTURES[0]), "python", None, random.Random(5))
    prepared.save(WORK / "cli.json")
    result = subprocess.run(["python3", "-m", "lifting.python", str(WORK / "cli.json")],
                            cwd=ROOT, capture_output=True, timeout=30)
    assert result.returncode == 0
    valid(result.stdout.decode())
