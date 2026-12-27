import builtins
import functools
import keyword
import math
import re
import sys

from lifting import base
from nodes.ops import INTRINSICS
from nodes.program import Program, Seq

HELPERS = {
    "__assert": "def __assert(actual, *expected):\n"
                "    try:\n"
                "        if not expected:\n"
                "            return bool(actual)\n"
                "        return bool(actual == expected[0])\n"
                "    except Exception:\n"
                "        return False",
    "__instanceof": "def __instanceof(value, cls):\n"
                    "    try:\n"
                    "        return isinstance(value, cls)\n"
                    "    except Exception:\n"
                    "        return False",
    "__clone": "def __clone(value):\n"
               "    try:\n"
               "        return __import__(\"copy\").copy(value)\n"
               "    except Exception:\n"
               "        return value",
    "__cmp": "def __cmp(left, right):\n"
             "    try:\n"
             "        return (left > right) - (left < right)\n"
             "    except Exception:\n"
             "        return 0",
    "__ushr": "def __ushr(left, right):\n"
              "    try:\n"
              "        return (int(left) & 0xffffffffffffffff) >> (int(right) & 63)\n"
              "    except Exception:\n"
              "        return 0",
    "__coalesce": "def __coalesce(left, right):\n"
                  "    return right if left is None else left",
    "__pairs": "def __pairs(value):\n"
               "    try:\n"
               "        if isinstance(value, dict):\n"
               "            return list(value.items())\n"
               "        return list(enumerate(value))\n"
               "    except Exception:\n"
               "        return []",
    "__floordiv": "def __floordiv(a, b):\n"
                  "    return a // b",
    "__matmul__": "def __matmul__(a, b):\n"
                  "    return a @ b",
    "functools": "import functools",
}

HELPER = re.compile(r"(?:__(?:assert|instanceof|clone|cmp|ushr|coalesce|pairs|floordiv"
                    r"|matmul__)|functools)\b")
IDENTIFIER = re.compile(r"[A-Za-z_][A-Za-z0-9_]*")
SIMPLE = re.compile(r"[A-Za-z_][A-Za-z0-9_]*")
IMPORT_STMT = re.compile(r"(?:import|from)\s")

OPERATORS = {
    "add": "+", "sub": "-", "mul": "*", "div": "/", "mod": "%", "pow": "**", "concat": "+",
    "eq": "==", "ne": "!=", "strict_eq": "==", "strict_ne": "!=", "lt": "<", "le": "<=",
    "gt": ">", "ge": ">=", "cmp": "__cmp", "and": "and", "or": "or", "xor": "^",
    "bit_and": "&", "bit_or": "|", "bit_xor": "^", "shl": "<<", "shr": ">>", "ushr": "__ushr",
    "coalesce": "__coalesce", "not": "not", "bit_not": "~", "neg": "-", "pos": "+",
    "pre_inc": "+", "pre_dec": "-", "post_inc": "+", "post_dec": "-",
}
AUGMENTED = frozenset(
    "add sub mul div mod pow concat bit_and bit_or bit_xor shl shr".split())

SPECIALS = {
    "INT_MAX": "9223372036854775807", "INT_MIN": "(-9223372036854775808)",
    "FLOAT_MAX": "1.7976931348623157e+308", "FLOAT_EPSILON": "2.220446049250313e-16",
    "NAN": "float(\"nan\")", "INF": "float(\"inf\")", "NEG_INF": "float(\"-inf\")",
    "NEG_ZERO": "(-0.0)", "EMPTY_STR": "\"\"", "HUGE_STR": "(\"A\" * 65536)",
    "NULL": "None", "TRUE": "True", "FALSE": "False", "EMPTY_ARRAY": "[]",
}


def quote(text):
    out = ["\""]
    for char in text:
        code = ord(char)
        if char == "\"":
            out.append("\\\"")
        elif char == "\\":
            out.append("\\\\")
        elif char == "\n":
            out.append("\\n")
        elif char == "\r":
            out.append("\\r")
        elif char == "\t":
            out.append("\\t")
        elif 32 <= code < 127:
            out.append(char)
        elif code < 256:
            out.append(f"\\x{code:02x}")
        elif code < 0x10000:
            out.append(f"\\u{code:04x}")
        else:
            out.append(f"\\U{code:08x}")
    out.append("\"")
    return "".join(out)


def quote_bytes(text):
    out = ["b\""]
    for char in text:
        code = ord(char)
        if char == "\"":
            out.append("\\\"")
        elif char == "\\":
            out.append("\\\\")
        elif 32 <= code < 127:
            out.append(char)
        else:
            out.append(f"\\x{code:02x}")
    out.append("\"")
    return "".join(out)


def clean(name):
    text = re.sub(r"[^A-Za-z0-9_]", "_", name or "")
    if not text or text[0].isdigit():
        text = f"_{text}"
    if keyword.iskeyword(text):
        text = f"{text}_"
    return text


def needed_prelude(names):
    return "\n\n".join(HELPERS[name] for name in HELPERS if name in names)


def recorded(method):
    @functools.wraps(method)
    def wrapper(self, node, ctx):
        text = method(self, node, ctx)
        if isinstance(text, str):
            self._used.update(HELPER.findall(text))
        return text
    return wrapper


class Shape:
    def __init__(self, program):
        self.program = program
        self.bodies = {}
        self.owner = {}
        self.after = {}
        self.tests = {}
        self.plans = {}
        for seq in [program.root] + program.library:
            self.visit(seq)

    def visit(self, seq):
        node = self.program.nodes.get(seq.head)
        if node is not None and seq.role == "body":
            self.bodies[node.nid] = seq
        for item in seq.items:
            if isinstance(item, Seq):
                if item.role == "body" and item.head is not None:
                    self.owner[item.head] = seq.head
                self.visit(item)

    def cases(self, nid):
        found = []
        default = False
        for item in self.bodies[nid].items:
            if not isinstance(item, Seq) or item.role != "body" or item.head is None:
                continue
            kind = self.program.nodes[item.head].KIND
            if kind not in ("Case", "Default") or (kind == "Default" and default):
                continue
            default = default or kind == "Default"
            found.append(item.head)
        return found

    def plan(self, nid):
        if nid not in self.plans:
            self.plans[nid] = self.cases(nid)
        return self.plans[nid]


class Emitter(base.Emitter):
    language = "python"
    toplevel_return = False
    inline_literals = True
    isolated_kinds = frozenset(("Method", "Class"))

    def __init__(self):
        self._shape = None
        self._used = set()
        self._imports = []

    def shape(self, ctx):
        if self._shape is None or self._shape.program is not ctx.program:
            self._shape = Shape(ctx.program)
        return self._shape

    def prelude(self):
        used = set(self._used)
        imports = list(self._imports)
        self._shape = None
        self._used = set()
        self._imports = []
        helpers = needed_prelude(used)
        blocks = []
        if imports:
            blocks.append("\n".join(imports))
        if helpers:
            blocks.append(helpers)
        return "\n\n".join(blocks)

    def var_name(self, var):
        return f"v{var}"

    def spell_op(self, op):
        return OPERATORS[op]

    def spell_special(self, token):
        self._used.update(HELPER.findall(SPECIALS[token]))
        return SPECIALS[token]

    def assign(self, name, expr, first):
        return f"{name} = {expr}"

    def assign_expr(self, name, expr):
        return f"({name} := {expr})"

    def member_name(self, name):
        return clean(name)

    def def_name(self, node):
        name = clean(node.attrs["name"])
        if node.origin != self.language:
            name = f"{name}_{node.nid}"
        return name

    def called(self, text):
        return text if SIMPLE.fullmatch(text) else f"({text})"

    def class_text(self, name):
        return clean(re.split(r"\\|::|\.", name)[-1])

    def opened(self, header, *inner):
        lines = [header]
        for stmt in list(inner) + ["pass"]:
            for part in stmt.split("\n"):
                lines.append(self.indent + part if part else part)
        return "\n".join(lines)

    def lead(self, inits, block):
        return "\n".join(list(inits) + [block])

    def flag_init(self, node, ctx, part="outer"):
        found = self.shape(ctx).after.get((node.nid, part), {})
        return [f"{flag} = False" for flag, action in sorted(found.items())
                if action is not None]

    def ended(self, node, ctx, part="outer"):
        found = self.shape(ctx).after.get((node.nid, part), {})
        lines = []
        for flag, action in sorted(found.items()):
            if action is None:
                lines.append(f"if {flag}: break")
            else:
                lines.append(f"if {flag}:")
                lines.append(self.indent + f"{flag} = False")
                for piece in action.split("\n"):
                    lines.append(self.indent + piece)
        return "\n".join(lines)

    def binary(self, op, left, right):
        if op == "cmp":
            return f"__cmp({left}, {right})"
        if op == "ushr":
            return f"__ushr({left}, {right})"
        if op == "coalesce":
            return f"__coalesce({left}, {right})"
        if op == "xor":
            return f"(bool({left}) != bool({right}))"
        if op in ("and", "or"):
            return f"({left} {op} {right})"
        return f"({left} {self.spell_op(op)} {right})"

    def augmented(self, target, op, value):
        if op in AUGMENTED:
            return f"{target} {self.spell_op(op)}= {value}"
        return f"{target} = {self.binary(op, target, value)}"

    def expr_Literal(self, node, ctx):
        kind = node.attrs["type"]
        value = node.attrs["value"]
        if kind == "special":
            return self.spell_special(value)
        if kind == "str":
            return quote(value)
        if kind == "bytes":
            return quote_bytes(value)
        if kind == "float":
            if math.isnan(value):
                return "float(\"nan\")"
            if math.isinf(value):
                return "float(\"inf\")" if value > 0 else "float(\"-inf\")"
            text = repr(value)
            return f"({text})" if text.startswith("-") else text
        text = str(value)
        return f"({text})" if text.startswith("-") else text

    def expr_ArrayLit(self, node, ctx):
        return f"[{', '.join(ctx.args('items'))}]"

    def expr_MapLit(self, node, ctx):
        entries = ctx.args("entries")
        pairs = ", ".join(f"{k}: {v}" for k, v in zip(entries[::2], entries[1::2]))
        return f"{{{pairs}}}" if pairs else "{}"

    def expr_PyTuple(self, node, ctx):
        items = ctx.args("items")
        if not items:
            return "()"
        if len(items) == 1:
            return f"({items[0]},)"
        return f"({', '.join(items)})"

    def expr_PySet(self, node, ctx):
        items = ctx.args("items")
        return "{" + ", ".join(items) + "}" if items else "set()"

    def expr_Index(self, node, ctx):
        return f"{self.called(ctx.arg('base'))}[{ctx.arg('key')}]"

    def emit_IndexStore(self, node, ctx):
        base_text = self.called(ctx.arg("base"))
        value = ctx.arg("value")
        keys = ctx.args("keys")
        op = node.attrs["op"]
        if node.attrs["append"]:
            target = base_text + "".join(f"[{k}]" for k in keys)
            stmt = f"{target}.append({value})"
        else:
            target = base_text + "".join(f"[{k}]" for k in keys[:-1])
            target = f"{target}[{keys[-1]}]" if keys else target
            stmt = f"{target} = {value}" if op is None else self.augmented(target, op, value)
        if ctx.used:
            stmt += "\n" + self.assign(ctx.name, value, ctx.first)
        return stmt

    def expr_BinaryOp(self, node, ctx):
        return self.binary(node.attrs["op"], ctx.arg("left"), ctx.arg("right"))

    def expr_UnaryOp(self, node, ctx):
        op = node.attrs["op"]
        value = ctx.arg("value")
        if op == "not":
            return f"(not {value})"
        return f"({self.spell_op(op)}{value})"

    def expr_UpdateOp(self, node, ctx):
        op = node.attrs["op"]
        target = ctx.arg("target")
        sign = self.spell_op(op)
        step = f"({target} := {target} {sign} 1)"
        if op.startswith("pre"):
            return step
        back = "-" if sign == "+" else "+"
        return f"({step} {back} 1)"

    def emit_UpdateOp(self, node, ctx):
        target = ctx.arg("target")
        sign = self.spell_op(node.attrs["op"])
        step = f"{target} {sign}= 1"
        if not ctx.used:
            return step
        if node.attrs["op"].startswith("pre"):
            return f"{step}\n{self.assign(ctx.name, target, ctx.first)}"
        return f"{self.assign(ctx.name, target, ctx.first)}\n{step}"

    def expr_Assign(self, node, ctx):
        if node.attrs["op"] is None:
            return ctx.arg("value")
        return self.binary(node.attrs["op"], ctx.arg("previous"), ctx.arg("value"))

    def expr_Ternary(self, node, ctx):
        return f"({ctx.arg('then')} if {ctx.arg('cond')} else {ctx.arg('otherwise')})"

    def expr_StrInterp(self, node, ctx):
        values = iter(ctx.args("values"))
        parts = []
        for part in node.attrs["parts"]:
            parts.append(quote(part) if part is not None else f"str({next(values)})")
        if not parts:
            return "\"\""
        return f"({' + '.join(parts)})" if len(parts) > 1 else parts[0]

    def expr_Convert(self, node, ctx):
        value = ctx.arg("value")
        to = node.attrs["to"]
        return {"int": "int", "float": "float", "str": "str", "bool": "bool",
                "array": "list", "object": "dict"}[to] + f"({value})"

    def expr_VarRef(self, node, ctx):
        scope = node.attrs["scope"]
        name = node.attrs["name"]
        if scope == "self":
            return "self"
        return clean(name)

    def arguments(self, node, ctx):
        texts = ctx.args()
        names = node.attrs["arg_names"]
        parts = []
        for index, text in enumerate(texts):
            label = names[index] if index < len(names) else None
            if label is not None and not text.startswith("*"):
                parts.append(f"{clean(label)}={text}")
            else:
                parts.append(text)
        return f"({', '.join(parts)})"

    def expr_Call(self, node, ctx):
        callee = ctx.callee()
        arguments = self.arguments(node, ctx)
        if callee.kind == "value":
            return f"{self.called(callee.text)}{arguments}"
        if callee.kind == "defined":
            return f"{callee.text}{arguments}"
        name = callee.text
        if name in INTRINSICS:
            return f"{name}{arguments}"
        return f"{clean(name)}{arguments}"

    def expr_MethodCall(self, node, ctx):
        receiver = self.called(ctx.arg("receiver"))
        return f"{receiver}.{clean(node.attrs['name'])}{self.arguments(node, ctx)}"

    def expr_StaticCall(self, node, ctx):
        callee = ctx.callee()
        name = node.attrs["name"]
        arguments = self.arguments(node, ctx)
        if callee.kind == "super":
            target = "__init__" if name == "__constructor" else clean(name)
            return f"super().{target}{arguments}"
        text = callee.text if callee.kind == "defined" else self.class_text(callee.text)
        return f"{text}.{clean(name)}{arguments}"

    def expr_New(self, node, ctx):
        callee = ctx.callee()
        arguments = self.arguments(node, ctx)
        if callee.kind == "value":
            return f"{self.called(callee.text)}{arguments}"
        if callee.kind == "defined":
            return f"{callee.text}{arguments}"
        return f"{self.class_text(callee.text)}{arguments}"

    def map_receiver(self, ctx):
        node = ctx.operand("object")
        while node.KIND == "Assign" and node.attrs["op"] is None:
            node = ctx.program.nodes[ctx.program.slots[node.operands[0]]]
        return node.KIND == "MapLit"

    def expr_PropGet(self, node, ctx):
        obj = self.called(ctx.arg("object"))
        if node.attrs["name"] is None:
            return f"{obj}[{ctx.arg('key')}]"
        if node.origin != self.language and self.map_receiver(ctx):
            return f"{obj}[{quote(node.attrs['name'])}]"
        return f"{obj}.{clean(node.attrs['name'])}"

    def emit_PropSet(self, node, ctx):
        obj = self.called(ctx.arg("object"))
        value = ctx.arg("value")
        op = node.attrs["op"]
        if node.attrs["name"] is None:
            target = f"{obj}[{ctx.arg('key')}]"
        elif node.origin != self.language and self.map_receiver(ctx):
            target = f"{obj}[{quote(node.attrs['name'])}]"
        else:
            target = f"{obj}.{clean(node.attrs['name'])}"
        stmt = f"{target} = {value}" if op is None else self.augmented(target, op, value)
        if ctx.used:
            stmt += "\n" + self.assign(ctx.name, value, ctx.first)
        return stmt

    def emit_Destructure(self, node, ctx):
        source = ctx.arg("source")
        targets = ctx.args("targets")
        keys = node.attrs["keys"]
        lines = [self.assign(ctx.name, source, ctx.first)] if ctx.used else []
        sequential = keys == list(range(len(keys)))
        if sequential and targets and node.attrs["rest"]:
            left = targets[:len(keys)] + [f"*{targets[-1]}"]
            lines.append(f"{', '.join(left)} = {source}")
        elif sequential and targets:
            left = targets[:len(keys)]
            suffix = "," if len(left) == 1 else ""
            lines.append(f"{', '.join(left)}{suffix} = {source}")
        else:
            for key, target in zip(keys, targets):
                index = quote(key) if isinstance(key, str) else str(key)
                lines.append(f"{target} = {self.called(source)}[{index}]")
            if node.attrs["rest"]:
                lines.append(f"{targets[-1]} = {source}")
        return "\n".join(lines)

    def expr_Spread(self, node, ctx):
        return f"*{ctx.arg('value')}"

    def emit_Unset(self, node, ctx):
        target = ctx.arg("target")
        keys = ctx.args("keys")
        name = node.attrs["name"]
        if keys:
            path = self.called(target) + "".join(f"[{k}]" for k in keys)
            stmt = f"del {path}.{clean(name)}" if name is not None else f"del {path}"
        elif name is not None:
            stmt = f"del {self.called(target)}.{clean(name)}"
        else:
            stmt = f"{target} = None"
        if ctx.used:
            stmt += "\n" + self.assign(ctx.name, "None", ctx.first)
        return stmt

    def emit_Print(self, node, ctx):
        values = ctx.args("values")
        if node.attrs["newline"]:
            text = f"print({', '.join(values)})"
        elif values:
            extra = ", sep=\"\"" if len(values) > 1 and node.origin != self.language else ""
            text = f"print({', '.join(values)}{extra}, end=\"\")"
        else:
            text = "print(end=\"\")"
        if ctx.used:
            text += "\n" + self.assign(ctx.name, "None", ctx.first)
        return text

    def close_suite(self, node, ctx):
        return ""

    def open_If(self, node, ctx):
        return self.opened(f"if {ctx.cond().expr}:")

    def open_ElseIf(self, node, ctx):
        return self.opened(f"elif {ctx.cond().expr}:")

    def open_Else(self, node, ctx):
        return self.opened("else:")

    close_If = close_ElseIf = close_Else = close_suite

    def guard_lines(self, cond):
        lines = []
        if cond.pre:
            lines.extend(cond.pre.split("\n"))
        if cond.expr is not None:
            lines.append(f"if not ({cond.expr}): break")
        return lines

    def open_While(self, node, ctx):
        cond = ctx.cond()
        inits = self.flag_init(node, ctx)
        if not cond.pre and cond.expr is not None:
            return self.lead(inits, self.opened(f"while {cond.expr}:"))
        return self.lead(inits, self.opened("while True:", *self.guard_lines(cond)))

    def close_While(self, node, ctx):
        return self.ended(node, ctx)

    def step_lines(self, step):
        if step is None:
            return []
        if step.exprs is not None:
            return list(step.exprs)
        return step.stmts.split("\n") if step.stmts else []

    def open_For(self, node, ctx):
        cond = ctx.cond()
        inits = self.flag_init(node, ctx)
        flag = f"__first_{node.nid}"
        inner = []
        steps = self.step_lines(ctx.step())
        if steps:
            inner.append(f"if not {flag}:\n" + "\n".join(self.indent + s for s in steps))
        inner.append(f"{flag} = False")
        inner.extend(self.guard_lines(cond))
        return self.lead(inits + [f"{flag} = True"], self.opened("while True:", *inner))

    def close_For(self, node, ctx):
        return self.ended(node, ctx)

    def open_DoWhile(self, node, ctx):
        cond = ctx.cond()
        inits = self.flag_init(node, ctx)
        flag = f"__do_{node.nid}"
        check = self.guard_lines(cond) or ["pass"]
        block = f"if not {flag}:\n" + "\n".join(self.indent + c for c in check)
        body = self.opened("while True:", block, f"{flag} = False")
        return self.lead(inits + [f"{flag} = True"], body)

    def close_DoWhile(self, node, ctx):
        return self.ended(node, ctx)

    def open_ForEach(self, node, ctx):
        params = ctx.params()
        keys = [p for p in params if p.role == "key"]
        values = [p for p in params if p.role != "key"]
        source = ctx.arg("iterable")
        inits = self.flag_init(node, ctx)
        extra = [f"{p.name} = None" for p in keys[1:] + values[1:]]
        if keys and values:
            header = f"for {keys[0].name}, {values[0].name} in __pairs({source}):"
        elif keys:
            header = f"for {keys[0].name} in {source}:"
        else:
            target = values[0].name if values else "_"
            header = f"for {target} in {source}:"
        return self.lead(inits, self.opened(header, *extra))

    def close_ForEach(self, node, ctx):
        return self.ended(node, ctx)

    def open_Switch(self, node, ctx):
        shape = self.shape(ctx)
        heads = shape.plan(node.nid)
        subject = ctx.arg("subject")
        fallback = next((i for i, h in enumerate(heads)
                         if ctx.program.nodes[h].KIND == "Default"), len(heads))
        tests = shape.tests.get(node.nid, {})
        subj = f"sw_subj_{node.nid}"
        flag = f"sw_{node.nid}"
        lines = self.flag_init(node, ctx) + [f"{subj} = {subject}", f"{flag} = {fallback}"]
        opened = False
        for index, head in enumerate(heads):
            if ctx.program.nodes[head].KIND == "Case" and index in tests:
                word = "elif" if opened else "if"
                opened = True
                lines.append(f"{word} {subj} == {tests[index]}: {flag} = {index}")
        return "\n".join(lines) + "\n" + self.opened("while True:")

    def close_Switch(self, node, ctx):
        tail = self.ended(node, ctx)
        return self.indent + "break" + ("\n" + tail if tail else "")

    def open_Case(self, node, ctx):
        shape = self.shape(ctx)
        owner = shape.owner[node.nid]
        position = shape.plan(owner).index(node.nid)
        shape.tests.setdefault(owner, {})[position] = ctx.arg("test")
        return self.opened(f"if sw_{owner} <= {position}:")

    def open_Default(self, node, ctx):
        shape = self.shape(ctx)
        owner = shape.owner[node.nid]
        position = shape.plan(owner).index(node.nid)
        return self.opened(f"if sw_{owner} <= {position}:")

    close_Case = close_Default = close_suite

    def open_Try(self, node, ctx):
        return self.opened("try:")

    close_Try = close_suite

    def catch_name(self, name, ctx):
        found = next((n for _, n in sorted(ctx.program.nodes.items())
                      if n.KIND == "Class" and n.attrs["name"] == name), None)
        if found is not None:
            return ctx._lifter.names[found.nid]
        base = self.class_text(name)
        known = getattr(builtins, base, None)
        if isinstance(known, type) and issubclass(known, BaseException):
            return base
        return None

    def open_Catch(self, node, ctx):
        params = ctx.params()
        names = [found for t in node.attrs["types"] if isinstance(t, str)
                 for found in (self.catch_name(t, ctx),) if found is not None]
        names = list(dict.fromkeys(names))
        if not names:
            clause = "Exception"
        elif len(names) == 1:
            clause = names[0]
        else:
            clause = f"({', '.join(names)})"
        header = f"except {clause}"
        if params:
            header += f" as {params[0].name}"
        extra = [f"{p.name} = None" for p in params[1:]]
        return self.opened(header + ":", *extra)

    close_Catch = close_suite

    def open_Finally(self, node, ctx):
        return self.opened("finally:")

    close_Finally = close_suite

    def unique(self, name, seen):
        text = clean(name) if name else "_v"
        out = text
        index = 0
        while out in seen:
            index += 1
            out = f"{text}_{index}"
        seen.add(out)
        return out

    def signature(self, params, instance=False):
        lead = []
        head = []
        kwonly = []
        rest = None
        kwrest = None
        seen = set()
        defaulted = False
        if instance:
            head.append("self")
            seen.add("self")
        for param in params:
            if param.role in ("key", "value", "exception"):
                continue
            ident = self.unique(param.name, seen)
            if param.role == "rest":
                if rest is None:
                    rest = ident
                else:
                    kwonly.append(f"{ident}=None")
            elif param.role == "keyword_rest":
                if kwrest is None:
                    kwrest = ident
                else:
                    kwonly.append(f"{ident}=None")
            elif param.role == "keyword":
                key = self.unique(param.key or param.name or "kw", seen)
                kwonly.append(f"{key}={param.default if param.default is not None else 'None'}")
                lead.append(f"{ident} = {key}")
            elif rest is not None:
                kwonly.append(f"{ident}={param.default if param.default is not None else 'None'}")
            else:
                default = param.default
                if param.role == "block" and default is None:
                    default = "None"
                if defaulted and default is None:
                    default = "None"
                if default is not None:
                    defaulted = True
                    head.append(f"{ident}={default}")
                else:
                    head.append(ident)
        parts = list(head)
        if rest is not None:
            parts.append(f"*{rest}")
        elif kwonly:
            parts.append("*")
        parts += kwonly
        if kwrest is not None:
            parts.append(f"**{kwrest}")
        return ", ".join(parts), lead

    def scope_lines(self, ctx):
        if not ctx.captures:
            return []
        chain = list(ctx._lifter.frame.chain())
        glob = []
        bound = []
        for name in ctx.captures:
            owner = next((f for f in chain
                          if any(self.var_name(v) == name for v in f.defined)), None)
            if owner is None:
                continue
            (glob if owner.node is None else bound).append(name)
        lines = []
        if glob:
            lines.append("global " + ", ".join(sorted(glob)))
        if bound:
            lines.append("nonlocal " + ", ".join(sorted(bound)))
        return lines

    def open_Func(self, node, ctx):
        signature, lead = self.signature(ctx.params())
        word = "async def" if node.attrs["async"] else "def"
        return self.opened(f"{word} {ctx.def_name()}({signature}):",
                           *(self.scope_lines(ctx) + lead))

    close_Func = close_suite

    def open_Closure(self, node, ctx):
        signature, lead = self.signature(ctx.params())
        word = "async def" if node.attrs["async"] else "def"
        return self.opened(f"{word} __cl_{node.nid}({signature}):",
                           *(self.scope_lines(ctx) + lead))

    def close_Closure(self, node, ctx):
        return self.assign(ctx.name, f"__cl_{node.nid}", ctx.first)

    def method_name(self, node):
        if node.attrs["role"] == "constructor" or node.attrs["name"] == "__constructor":
            return "__init__"
        return clean(node.attrs["name"])

    def open_Method(self, node, ctx):
        static = node.attrs["static"] and node.attrs["role"] != "constructor"
        signature, lead = self.signature(ctx.params(), instance=not static)
        header = f"def {self.method_name(node)}({signature}):"
        if static:
            header = "@staticmethod\n" + header
        return self.opened(header, *(self.scope_lines(ctx) + lead))

    close_Method = close_suite

    def open_Class(self, node, ctx):
        parent = ctx.parent_class()
        bases = []
        if parent is not None:
            bases.append(parent.text if parent.kind == "defined"
                         else self.class_text(parent.text))
        bases += [self.class_text(name) for name in node.attrs["interfaces"]]
        header = f"class {ctx.def_name()}"
        if bases:
            header += f"({', '.join(bases)})"
        inner = []
        for prop in ctx.props():
            default = prop.default if prop.default is not None else "None"
            inner.append(f"{clean(prop.name)} = {default}")
        return self.opened(header + ":", *inner)

    close_Class = close_suite

    def emit_Return(self, node, ctx):
        value = ctx.arg("value")
        return "return" if value is None else f"return {value}"

    def crossings(self, node, ctx, crossed):
        return [(target.node.nid, "outer") for target in reversed(crossed)]

    def rungs(self, node, ctx):
        targets = ctx._lifter.frame.targets
        return self.crossings(node, ctx, targets[-ctx.level:])

    def escape(self, ctx, rungs, flag, action):
        after = self.shape(ctx).after
        for rung in rungs[:-1]:
            after.setdefault(rung, {})[flag] = None
        after.setdefault(rungs[-1], {})[flag] = action
        return f"{flag} = True\nbreak"

    def leap(self, node, ctx, prefix, action):
        rungs = self.rungs(node, ctx)
        if not rungs:
            return ""
        landing, _ = rungs[-1]
        if len(rungs) == 1:
            return action
        return self.escape(ctx, rungs[:-1], f"{prefix}_{landing}", action)

    def emit_Break(self, node, ctx):
        return self.leap(node, ctx, "brk", "break")

    def emit_Continue(self, node, ctx):
        return self.leap(node, ctx, "nxt", "continue")

    def emit_Throw(self, node, ctx):
        return f"raise {ctx.arg('value')}"

    def emit_Opaque(self, node, ctx):
        if node.attrs["lang"] == self.language and not node.attrs["names"] \
                and IMPORT_STMT.match(node.attrs["text"].strip()):
            for line in node.attrs["text"].split("\n"):
                line = line.strip()
                if line and line not in self._imports:
                    self._imports.append(line)
            return ""
        pairs = [(name, text) for name, text in zip(node.attrs["names"], ctx.args("uses"))
                 if IDENTIFIER.fullmatch(name)]
        lines = [f"{name} = {text}" for name, text in pairs]
        text = node.attrs["text"]
        if node.attrs["is_expr"]:
            lines.append(self.assign(ctx.name, f"({text.strip()})", ctx.first))
        else:
            lines.append(ctx.raw(text))
        lines += [f"{text} = {name}" for name, text in pairs]
        return ctx.raw("\n".join(lines))

    def expr_GenYield(self, node, ctx):
        value = ctx.arg("value")
        if node.attrs["delegate"]:
            return f"(yield from {value})" if value is not None else "(yield from [])"
        return f"(yield {value})" if value is not None else "(yield)"

    def expr_Await(self, node, ctx):
        return f"(await {ctx.arg('value')})"


for _name, _method in list(vars(Emitter).items()):
    if _name.startswith(("expr_", "emit_", "open_", "close_")) and _name != "close_suite":
        setattr(Emitter, _name, recorded(_method))


def lift_program(program, pool=None, resolver=None):
    return base.lift(program, "python", Emitter(), pool, resolver)


def main(argv):
    if len(argv) != 1:
        print("usage: python3 -m lifting.python <program.json>", file=sys.stderr)
        return 2
    sys.stdout.write(lift_program(Program.load(argv[0])))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
