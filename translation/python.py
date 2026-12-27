import argparse
import json
import os
import random
import re
import subprocess
import sys
from collections import Counter

from translation.builder import Builder
from translation.errors import TranslationError

PARSER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "parsers", "python", "parse.py")
PARSE_TIMEOUT = 30
RECURSION = 20000

BINOP = {
    "Add": "add", "Sub": "sub", "Mult": "mul", "Div": "div", "Mod": "mod", "Pow": "pow",
    "LShift": "shl", "RShift": "shr", "BitOr": "bit_or", "BitAnd": "bit_and", "BitXor": "bit_xor",
}
AUGOP = dict(BINOP)
UNOP = {"Not": "not", "USub": "neg", "UAdd": "pos", "Invert": "bit_not"}
CMP = {"Eq": "eq", "NotEq": "ne", "Lt": "lt", "LtE": "le", "Gt": "gt", "GtE": "ge",
       "Is": "strict_eq", "IsNot": "strict_ne"}
CONVERSIONS = {114: "repr", 115: "str", 97: "ascii"}
IMPORT_ALLOW = frozenset(("re", "json", "struct", "array", "collections", "heapq", "binascii",
                          "zlib", "hashlib", "itertools", "math", "io"))


class Unsupported(Exception):
    pass


class Checkpoint:
    def __init__(self, builder):
        self.builder = builder
        self.mark = builder.program._next
        self.slots = len(builder.program.slots)
        self.depth = len(builder._scopes)
        self.length = len(builder.seq.items)
        self.names = [dict(scope.names) for scope in builder._scopes]

    def restore(self):
        builder = self.builder
        del builder._scopes[self.depth:]
        for scope, names in zip(builder._scopes, self.names):
            scope.names = names
        del builder.seq.items[self.length:]
        program = builder.program
        for nid in [n for n in program.nodes if n > self.mark]:
            del program.nodes[nid]
        del program.slots[self.slots:]
        builder._bound = {n for n in builder._bound if n <= self.mark}
        builder._listed = {n for n in builder._listed if n <= self.mark}


def walk(node):
    stack = [node]
    while stack:
        current = stack.pop()
        yield current
        for key, value in current.items():
            if key[0] == "_":
                continue
            if isinstance(value, dict) and "_type" in value:
                stack.append(value)
            elif isinstance(value, list):
                for item in value:
                    if isinstance(item, dict) and "_type" in item:
                        stack.append(item)


def split_lines(text):
    lines = []
    start = index = 0
    size = len(text)
    while index < size:
        char = text[index]
        if char == "\r":
            index += 2 if index + 1 < size and text[index + 1] == "\n" else 1
            lines.append(text[start:index])
            start = index
        elif char == "\n":
            index += 1
            lines.append(text[start:index])
            start = index
        else:
            index += 1
    if start < size:
        lines.append(text[start:])
    return lines


class Translator:
    def __init__(self, tree, source):
        self.tree = tree
        self.lines = split_lines(source)
        self.b = Builder("python")
        self.loops = []
        self.exceptions = []
        self.causes = Counter()

    def run(self):
        self.statements(self.tree["body"])
        self.b.program.prune()
        if not self.b.program.root.items:
            raise TranslationError("empty program")
        nodes = self.b.program.nodes
        if nodes and all(node.KIND == "Opaque" for node in nodes.values()):
            raise TranslationError("every statement is opaque")
        return self.b.finish()

    def statements(self, nodes):
        for node in nodes:
            self.statement(node)

    def statement(self, node):
        handler = getattr(self, "st_" + node["_type"], None)
        checkpoint = Checkpoint(self.b)
        loops, exceptions = list(self.loops), list(self.exceptions)
        try:
            if handler is None:
                self.opaque(node, False)
            else:
                handler(node)
        except RecursionError:
            raise
        except (Unsupported, Exception) as error:
            checkpoint.restore()
            self.loops, self.exceptions = loops, exceptions
            if not isinstance(error, Unsupported):
                self.causes[f"{type(error).__name__}"] += 1
            self.opaque(node, False)

    def segment(self, node):
        pos = node.get("_pos")
        if pos is None:
            return None
        lineno, col, end_lineno, end_col = pos
        if end_lineno == lineno:
            return self.lines[lineno - 1].encode("utf-8")[col:end_col].decode("utf-8", "replace")
        first = self.lines[lineno - 1].encode("utf-8")[col:].decode("utf-8", "replace")
        middle = self.lines[lineno:end_lineno - 1]
        last = self.lines[end_lineno - 1].encode("utf-8")[:end_col].decode("utf-8", "replace")
        return first + "".join(middle) + last

    def opaque(self, node, is_expr):
        text = self.segment(node)
        if text is None:
            raise Unsupported("no source for opaque")
        self.causes[node["_type"]] += 1
        seen = []
        for item in walk(node):
            if item["_type"] == "Name" and item["id"] not in seen:
                seen.append(item["id"])
        return self.b.opaque(text, seen, is_expr)

    def emit(self, nid):
        return self.b.emit(nid)

    def stash(self, nid):
        node = self.b.node(nid)
        if node.KIND in ("Func", "Class"):
            return nid
        name = self.b.temp()
        self.b.bind(name, nid, local=True)
        return self.b.lookup(name)

    def float_of(self, value):
        if isinstance(value, str):
            return {"nan": float("nan"), "inf": float("inf"), "-inf": float("-inf")}[value]
        return float(value)

    def literal(self, enc):
        kind = enc["k"]
        if kind == "none":
            return self.b.literal(None)
        if kind == "bool":
            return self.b.literal(enc["v"])
        if kind == "int":
            return self.b.literal(enc["v"])
        if kind == "float":
            return self.b.literal(self.float_of(enc["v"]))
        if kind == "complex":
            parts = (self.b.literal(self.float_of(enc["re"])),
                     self.b.literal(self.float_of(enc["im"])))
            return self.b.call("complex", parts)
        if kind == "str":
            return self.b.literal(enc["v"])
        if kind == "bytes":
            return self.b.literal(enc["v"].encode("latin-1"))
        if kind == "ellipsis":
            return self.b.data("VarRef", scope="constant", name="Ellipsis")
        raise Unsupported("unhandled constant")

    def expr(self, node):
        handler = getattr(self, "ex_" + node["_type"], None)
        if handler is None:
            return self.opaque(node, True)
        return handler(node)

    def bound(self, node):
        return self.b.literal(None) if node is None else self.expr(node)

    def ex_Constant(self, node):
        return self.literal(node["value"])

    def ex_Name(self, node):
        nid = self.b.lookup(node["id"])
        if nid is not None:
            return nid
        return self.b.data("VarRef", scope="global", name=node["id"])

    def elements(self, elts):
        out = []
        for element in elts:
            if element["_type"] == "Starred":
                out.append(self.b.data("Spread", (self.expr(element["value"]),)))
            else:
                out.append(self.expr(element))
        return out

    def ex_List(self, node):
        return self.b.data("ArrayLit", self.elements(node["elts"]))

    def ex_Tuple(self, node):
        return self.b.data("PyTuple", self.elements(node["elts"]))

    def ex_Set(self, node):
        return self.b.data("PySet", self.elements(node["elts"]))

    def ex_Dict(self, node):
        keys, values = node["keys"], node["values"]
        if all(key is not None for key in keys):
            entries = []
            for key, value in zip(keys, values):
                entries.append(self.expr(key))
                entries.append(self.expr(value))
            return self.b.data("MapLit", entries)
        name = self.b.temp()
        self.b.bind(name, self.b.data("MapLit"), local=True)
        for key, value in zip(keys, values):
            if key is None:
                self.emit(self.b.data("MethodCall", (self.b.lookup(name), self.expr(value)),
                                      name="update"))
            else:
                self.emit(self.b.data("IndexStore", (self.b.lookup(name), self.expr(value),
                                                      self.expr(key))))
        return self.b.lookup(name)

    def ex_BinOp(self, node):
        kind = node["op"]["_type"]
        left, right = self.expr(node["left"]), self.expr(node["right"])
        if kind in BINOP:
            return self.b.data("BinaryOp", (left, right), op=BINOP[kind])
        if kind == "FloorDiv":
            return self.b.call("__floordiv", (left, right))
        if kind == "MatMult":
            return self.b.call("__matmul__", (left, right))
        raise Unsupported("binary operator")

    def ex_UnaryOp(self, node):
        kind = node["op"]["_type"]
        if kind not in UNOP:
            raise Unsupported("unary operator")
        return self.b.data("UnaryOp", (self.expr(node["operand"]),), op=UNOP[kind])

    def ex_BoolOp(self, node):
        op = "and" if node["op"]["_type"] == "And" else "or"
        values = node["values"]

        def build(index):
            if index == len(values) - 1:
                return self.expr(values[index])
            return self.b.short_circuit(op, self.expr(values[index]),
                                        lambda: build(index + 1))
        return build(0)

    def compare_one(self, op, left, right):
        if op == "In":
            return self.b.data("MethodCall", (right, left), name="__contains__")
        if op == "NotIn":
            inner = self.b.data("MethodCall", (right, left), name="__contains__")
            return self.b.data("UnaryOp", (inner,), op="not")
        return self.b.data("BinaryOp", (left, right), op=CMP[op])

    def ex_Compare(self, node):
        ops = [o["_type"] for o in node["ops"]]
        comparators = node["comparators"]
        left = self.expr(node["left"])
        if len(ops) == 1:
            return self.compare_one(ops[0], left, self.expr(comparators[0]))

        def chain(current, index):
            if index == len(ops) - 1:
                return self.compare_one(ops[index], current, self.expr(comparators[index]))
            name = self.b.temp()
            self.b.bind(name, self.expr(comparators[index]), local=True)
            holder = self.b.lookup(name)
            first = self.compare_one(ops[index], current, holder)
            return self.b.short_circuit("and", first, lambda: chain(holder, index + 1))
        return chain(left, 0)

    def ex_IfExp(self, node):
        if self.simple(node["body"]) and self.simple(node["orelse"]):
            return self.b.data("Ternary", (self.expr(node["test"]), self.expr(node["body"]),
                                           self.expr(node["orelse"])))
        return self.b.select(self.expr(node["test"]), lambda: self.expr(node["body"]),
                             lambda: self.expr(node["orelse"]))

    def simple(self, node):
        return node["_type"] in ("Constant", "Name")

    def ex_NamedExpr(self, node):
        return self.b.bind(node["target"]["id"], self.expr(node["value"]))

    def arguments(self, node):
        operands, names = [], []
        for argument in node["args"]:
            if argument["_type"] == "Starred":
                operands.append(self.b.data("Spread", (self.expr(argument["value"]),)))
            else:
                operands.append(self.expr(argument))
            names.append(None)
        for keyword in node["keywords"]:
            if keyword["arg"] is None:
                operands.append(self.b.data("Spread", (self.expr(keyword["value"]),)))
                names.append(None)
            else:
                operands.append(self.expr(keyword["value"]))
                names.append(keyword["arg"])
        return operands, names

    def ex_Call(self, node):
        func = node["func"]
        operands, names = self.arguments(node)
        attrs = {"arg_names": names} if any(names) else {}
        if func["_type"] == "Name":
            local = self.b.lookup(func["id"])
            if local is not None and self.b.lookup_func(func["id"]) is None \
                    and self.b.node(local).KIND not in ("Func", "Class"):
                return self.b.data("Call", (local, *operands), dynamic=True, **attrs)
            return self.b.call(func["id"], operands, **attrs)
        if func["_type"] == "Attribute":
            receiver = self.expr(func["value"])
            return self.b.data("MethodCall", (receiver, *operands), name=func["attr"], **attrs)
        callee = self.expr(func)
        return self.b.data("Call", (callee, *operands), dynamic=True, **attrs)

    def ex_Attribute(self, node):
        return self.b.data("PropGet", (self.expr(node["value"]),), name=node["attr"])

    def slice_key(self, node):
        if node["_type"] == "Slice":
            return self.b.call("slice", (self.bound(node["lower"]), self.bound(node["upper"]),
                                         self.bound(node["step"])))
        if node["_type"] == "Tuple":
            items = []
            for element in node["elts"]:
                if element["_type"] == "Slice":
                    items.append(self.slice_key(element))
                elif element["_type"] == "Starred":
                    items.append(self.b.data("Spread", (self.expr(element["value"]),)))
                else:
                    items.append(self.expr(element))
            return self.b.data("PyTuple", items)
        return self.expr(node)

    def ex_Subscript(self, node):
        return self.b.data("Index", (self.expr(node["value"]), self.slice_key(node["slice"])))

    def ex_Starred(self, node):
        raise Unsupported("starred outside a sequence")

    def ex_Slice(self, node):
        return self.slice_key(node)

    def formatted(self, node):
        value = self.expr(node["value"])
        conversion = node["conversion"]
        if conversion in CONVERSIONS:
            value = self.b.call(CONVERSIONS[conversion], (value,))
        if node["format_spec"] is not None:
            value = self.b.call("format", (value, self.expr(node["format_spec"])))
        return value

    def ex_JoinedStr(self, node):
        parts, values = [], []
        texts = []
        for part in node["values"]:
            if part["_type"] == "Constant":
                piece = self.literal_text(part["value"])
                parts.append(piece)
                texts.append(piece)
            elif part["_type"] == "FormattedValue":
                parts.append(None)
                values.append(self.formatted(part))
            else:
                raise Unsupported("f-string part")
        if not values:
            return self.b.literal("".join(texts))
        return self.b.data("StrInterp", values, parts=parts)

    def literal_text(self, enc):
        if enc["k"] == "str":
            return enc["v"]
        if enc["k"] == "bytes":
            return enc["v"]
        raise Unsupported("non-text f-string literal")

    def ex_FormattedValue(self, node):
        return self.b.data("StrInterp", (self.formatted(node),), parts=[None])

    def ex_Lambda(self, node):
        head = self.b.control("Closure", arrow=True)
        with self.b.body(head):
            self.parameters(head, node["args"])
            self.b.jump("Return", (self.expr(node["body"]),))
        return head

    def ex_Yield(self, node):
        value = node["value"]
        return self.b.data("GenYield", () if value is None else (self.expr(value),))

    def ex_YieldFrom(self, node):
        return self.b.data("GenYield", (self.expr(node["value"]),), delegate=True)

    def ex_Await(self, node):
        return self.b.data("Await", (self.expr(node["value"]),))

    def comprehension(self, node, kind):
        name = self.b.temp()
        if kind == "dict":
            empty = self.b.data("MapLit")
        elif kind == "set":
            empty = self.b.data("PySet")
        else:
            empty = self.b.data("ArrayLit")
        self.b.bind(name, empty, local=True)

        def innermost():
            holder = self.b.lookup(name)
            if kind == "dict":
                self.emit(self.b.data("IndexStore", (holder, self.expr(node["value"]),
                                                     self.expr(node["key"]))))
            elif kind == "set":
                self.emit(self.b.data("MethodCall", (holder, self.expr(node["elt"])), name="add"))
            else:
                self.emit(self.b.data("IndexStore", (holder, self.expr(node["elt"])), append=True))
        self.generators(node["generators"], 0, innermost)
        return self.b.lookup(name)

    def generators(self, clauses, index, innermost):
        if index == len(clauses):
            innermost()
            return
        clause = clauses[index]
        iterable = self.expr(clause["iter"])
        if clause.get("is_async"):
            iterable = self.b.data("Await", (iterable,))
        head = self.b.control("ForEach", (iterable,))
        with self.b.body(head):
            target = clause["target"]
            if target["_type"] == "Name":
                self.b.param(head, target["id"], role="value")
            else:
                temp = self.b.temp()
                self.b.param(head, temp, role="value")
                self.assign(target, self.b.lookup(temp))
            self.conditions(clause["ifs"], clauses, index, innermost)

    def conditions(self, tests, clauses, index, innermost):
        if not tests:
            self.generators(clauses, index + 1, innermost)
            return
        with self.b.body(self.b.control("If", (self.expr(tests[0]),))):
            self.conditions(tests[1:], clauses, index, innermost)

    def ex_ListComp(self, node):
        return self.comprehension(node, "list")

    def ex_SetComp(self, node):
        return self.comprehension(node, "set")

    def ex_DictComp(self, node):
        return self.comprehension(node, "dict")

    def ex_GeneratorExp(self, node):
        return self.comprehension(node, "list")

    def assign(self, target, value):
        kind = target["_type"]
        if kind == "Name":
            return self.b.bind(target["id"], value)
        if kind in ("Tuple", "List"):
            return self.unpack(target, value)
        if kind == "Attribute":
            return self.emit(self.b.data("PropSet", (self.expr(target["value"]), value),
                                         name=target["attr"]))
        if kind == "Subscript":
            return self.emit(self.b.data("IndexStore", (self.expr(target["value"]), value,
                                                        self.slice_key(target["slice"]))))
        if kind == "Starred":
            return self.assign(target["value"], value)
        raise Unsupported("assignment target")

    def unpack(self, target, source):
        elements = target["elts"]
        if any(element["_type"] == "Starred" for element in elements):
            return self.unpack_star(target, self.stash(source))
        names, later = [], []
        for element in elements:
            if element["_type"] == "Name":
                name = element["id"]
                if self.b.lookup(name) is None:
                    self.b.declare(name)
                names.append(name)
            else:
                name = self.b.temp()
                self.b.declare(name, local=True)
                names.append(name)
                later.append((element, name))
        slots = [self.b.lookup(name) for name in names]
        self.emit(self.b.data("Destructure", [source, *slots],
                              keys=list(range(len(elements))), rest=False))
        for element, name in later:
            self.assign(element, self.b.lookup(name))

    def unpack_star(self, target, source):
        elements = target["elts"]
        star = next(i for i, e in enumerate(elements) if e["_type"] == "Starred")
        before = elements[:star]
        after = elements[star + 1:]
        for index, element in enumerate(before):
            self.assign(element, self.b.data("Index", (source, self.b.literal(index))))
        stop = self.b.literal(-len(after)) if after else self.b.literal(None)
        span = self.b.call("slice", (self.b.literal(star), stop, self.b.literal(None)))
        self.assign(elements[star]["value"], self.b.data("Index", (source, span)))
        for index, element in enumerate(after):
            key = self.b.literal(index - len(after))
            self.assign(element, self.b.data("Index", (source, key)))

    def load_target(self, target):
        kind = target["_type"]
        if kind == "Name":
            return self.ex_Name(target)
        if kind == "Attribute":
            return self.ex_Attribute(target)
        if kind == "Subscript":
            return self.ex_Subscript(target)
        raise Unsupported("augmented target")

    def st_Assign(self, node):
        value = self.expr(node["value"])
        for target in node["targets"]:
            self.assign(target, value)

    def st_AugAssign(self, node):
        target = node["target"]
        kind = node["op"]["_type"]
        value = self.expr(node["value"])
        if kind in AUGOP:
            op = AUGOP[kind]
            if target["_type"] == "Name":
                previous = self.load_target(target)
                self.b.bind(target["id"], self.b.data("Assign", (value, previous), op=op))
                return
            if target["_type"] == "Attribute":
                self.emit(self.b.data("PropSet", (self.expr(target["value"]), value),
                                      name=target["attr"], op=op))
                return
            if target["_type"] == "Subscript":
                self.emit(self.b.data("IndexStore", (self.expr(target["value"]), value,
                                                     self.slice_key(target["slice"])), op=op))
                return
        helper = "__floordiv" if kind == "FloorDiv" else "__matmul__"
        current = self.load_target(target)
        self.assign(target, self.b.call(helper, (current, value)))

    def st_AnnAssign(self, node):
        if node["value"] is not None:
            self.assign(node["target"], self.expr(node["value"]))
        elif node["target"]["_type"] == "Name" and self.b.lookup(node["target"]["id"]) is None:
            self.b.declare(node["target"]["id"])

    def st_Expr(self, node):
        nid = self.expr(node["value"])
        if self.b.node(nid).CATEGORY == "data" and self.b.node(nid).KIND != "Literal":
            self.emit(nid)

    def st_Pass(self, node):
        return

    def st_Import(self, node):
        for alias in node["names"]:
            self.import_name(alias["name"], alias.get("asname"))

    def st_ImportFrom(self, node):
        if node.get("level"):
            return
        module = node["module"]
        if module is None or module.split(".")[0] not in IMPORT_ALLOW:
            return
        pieces = []
        for alias in node["names"]:
            piece = alias["name"]
            if alias.get("asname"):
                piece += " as " + alias["asname"]
            pieces.append(piece)
        if pieces:
            self.b.opaque("from " + module + " import " + ", ".join(pieces), (), False)

    def import_name(self, name, asname):
        if name.split(".")[0] not in IMPORT_ALLOW:
            return
        text = "import " + name
        if asname:
            text += " as " + asname
        self.b.opaque(text, (), False)

    def st_Global(self, node):
        for name in node["names"]:
            if self.b.lookup(name) is None and self.b.lookup_outer(name) is not None:
                self.b.capture(name, by_ref=True)

    st_Nonlocal = st_Global

    def st_Delete(self, node):
        for target in node["targets"]:
            kind = target["_type"]
            if kind == "Name":
                nid = self.b.lookup(target["id"])
                if nid is None:
                    nid = self.b.data("VarRef", scope="global", name=target["id"])
                self.emit(self.b.data("Unset", (nid,)))
            elif kind == "Subscript":
                self.emit(self.b.data("Unset", (self.expr(target["value"]),
                                                self.slice_key(target["slice"]))))
            elif kind == "Attribute":
                self.emit(self.b.data("Unset", (self.expr(target["value"]),), name=target["attr"]))
            else:
                raise Unsupported("delete target")

    def st_Assert(self, node):
        test = self.expr(node["test"])
        head = self.b.control("If", (self.b.data("UnaryOp", (test,), op="not"),))
        with self.b.body(head):
            message = () if node["msg"] is None else (self.expr(node["msg"]),)
            self.b.jump("Throw", (self.b.new("AssertionError", message),))

    def st_Raise(self, node):
        if node["exc"] is None:
            if self.exceptions:
                self.b.jump("Throw", (self.exceptions[-1],))
            else:
                self.b.jump("Throw", (self.b.new("RuntimeError", ()),))
        else:
            self.b.jump("Throw", (self.expr(node["exc"]),))

    def st_Return(self, node):
        value = node["value"]
        self.b.jump("Return", () if value is None else (self.expr(value),))

    def st_Break(self, node):
        if not self.loops:
            raise Unsupported("break outside a loop")
        flag = self.loops[-1]
        if flag is not None:
            self.b.bind(flag, self.b.literal(True))
        self.b.jump("Break", level=1)

    def st_Continue(self, node):
        if not self.loops:
            raise Unsupported("continue outside a loop")
        self.b.jump("Continue", level=1)

    def st_If(self, node):
        head = self.b.control("If", (self.expr(node["test"]),))
        with self.b.body(head):
            self.statements(node["body"])
        orelse = node["orelse"]
        while len(orelse) == 1 and orelse[0]["_type"] == "If":
            branch = orelse[0]
            middle = self.b.control("ElseIf", (), (head,))
            with self.b.body(middle):
                with self.b.body(middle, role="cond"):
                    cond = self.expr(branch["test"])
                self.b.set_operands(middle, (cond,))
                self.statements(branch["body"])
            orelse = branch["orelse"]
        if orelse:
            with self.b.body(self.b.control("Else", (), (head,))):
                self.statements(orelse)

    def enter_loop_flag(self, node):
        if node["orelse"]:
            name = self.b.temp()
            self.b.bind(name, self.b.literal(False), local=True)
            return name
        return None

    def leave_loop_flag(self, flag, node):
        if flag is not None:
            test = self.b.data("UnaryOp", (self.b.lookup(flag),), op="not")
            with self.b.body(self.b.control("If", (test,))):
                self.statements(node["orelse"])

    def st_While(self, node):
        flag = self.enter_loop_flag(node)
        head = self.b.control("While")
        self.loops.append(flag)
        with self.b.body(head):
            with self.b.body(head, role="cond"):
                cond = self.expr(node["test"])
            self.b.set_operands(head, (cond,))
            self.statements(node["body"])
        self.loops.pop()
        self.leave_loop_flag(flag, node)

    def st_For(self, node, is_async=False):
        flag = self.enter_loop_flag(node)
        iterable = self.expr(node["iter"])
        if is_async:
            iterable = self.b.data("Await", (iterable,))
        head = self.b.control("ForEach", (iterable,))
        self.loops.append(flag)
        with self.b.body(head):
            target = node["target"]
            if target["_type"] == "Name":
                self.b.param(head, target["id"], role="value")
            else:
                temp = self.b.temp()
                self.b.param(head, temp, role="value")
                self.assign(target, self.b.lookup(temp))
            self.statements(node["body"])
        self.loops.pop()
        self.leave_loop_flag(flag, node)

    def st_AsyncFor(self, node):
        self.st_For(node, is_async=True)

    def st_With(self, node, is_async=False):
        self.with_items(node["items"], 0, node["body"], is_async)

    def st_AsyncWith(self, node):
        self.st_With(node, is_async=True)

    def with_items(self, items, index, body, is_async):
        if index == len(items):
            self.statements(body)
            return
        item = items[index]
        manager = self.stash(self.expr(item["context_expr"]))
        entered = self.b.data("MethodCall", (manager,),
                              name="__aenter__" if is_async else "__enter__")
        if is_async:
            entered = self.b.data("Await", (entered,))
        if item["optional_vars"] is not None:
            self.assign(item["optional_vars"], entered)
        else:
            self.emit(entered)
        head = self.b.control("Try")
        with self.b.body(head):
            self.with_items(items, index + 1, body, is_async)
        with self.b.body(self.b.control("Finally", (), (head,))):
            exit_call = self.b.data("MethodCall", (manager, self.b.literal(None),
                                                   self.b.literal(None), self.b.literal(None)),
                                    name="__aexit__" if is_async else "__exit__")
            if is_async:
                exit_call = self.b.data("Await", (exit_call,))
            self.emit(exit_call)

    def st_Try(self, node):
        head = self.b.control("Try")
        with self.b.body(head):
            self.statements(node["body"])
            self.statements(node["orelse"])
        for handler in node["handlers"]:
            caught = self.b.control("Catch", (), (head,), types=self.exception_types(handler["type"]))
            with self.b.body(caught):
                param = self.b.param(caught, handler["name"], role="exception")
                self.exceptions.append(param)
                self.statements(handler["body"])
                self.exceptions.pop()
        if node["finalbody"]:
            with self.b.body(self.b.control("Finally", (), (head,))):
                self.statements(node["finalbody"])

    st_TryStar = st_Try

    def exception_types(self, node):
        if node is None:
            return []
        if node["_type"] == "Name":
            return [node["id"]]
        if node["_type"] == "Attribute":
            return [node["attr"]]
        if node["_type"] == "Tuple":
            names = []
            for element in node["elts"]:
                if element["_type"] == "Name":
                    names.append(element["id"])
                elif element["_type"] == "Attribute":
                    names.append(element["attr"])
            return names
        return []

    def parameters(self, owner, args):
        positional = args["posonlyargs"] + args["args"]
        defaults = args["defaults"]
        start = len(positional) - len(defaults)
        for index, param in enumerate(positional):
            default = self.expr(defaults[index - start]) if index >= start else None
            self.b.param(owner, param["arg"], default, role="positional",
                         type=self.annotation(param))
        if args["vararg"] is not None:
            self.b.param(owner, args["vararg"]["arg"], None, role="rest",
                         type=self.annotation(args["vararg"]))
        for param, default in zip(args["kwonlyargs"], args["kw_defaults"]):
            value = None if default is None else self.expr(default)
            self.b.param(owner, param["arg"], value, role="keyword",
                         type=self.annotation(param))
        if args["kwarg"] is not None:
            self.b.param(owner, args["kwarg"]["arg"], None, role="keyword_rest",
                         type=self.annotation(args["kwarg"]))

    def annotation(self, param):
        node = param.get("annotation")
        if node is None:
            return None
        return self.segment(node)

    def has_yield(self, body):
        for statement in body:
            stack = [statement]
            while stack:
                current = stack.pop()
                kind = current["_type"]
                if kind in ("Yield", "YieldFrom"):
                    return True
                if kind in ("FunctionDef", "AsyncFunctionDef", "Lambda", "ClassDef"):
                    continue
                for key, value in current.items():
                    if key[0] == "_":
                        continue
                    if isinstance(value, dict) and "_type" in value:
                        stack.append(value)
                    elif isinstance(value, list):
                        for item in value:
                            if isinstance(item, dict) and "_type" in item:
                                stack.append(item)
        return False

    def decorate(self, name, nid, decorators):
        value = nid
        for decorator in reversed(decorators):
            value = self.b.data("Call", (self.expr(decorator), value), dynamic=True)
        self.b.bind(name, value)

    def st_FunctionDef(self, node, is_async=False):
        name = node["name"]
        generator = self.has_yield(node["body"])
        nid = self.b.control("Func", name=name, **{"async": is_async, "generator": generator})
        self.b.declare_func(name, nid)
        with self.b.body(nid, isolated=False, lexical=False):
            self.parameters(nid, node["args"])
            self.statements(node["body"])
        self.decorate(name, nid, node["decorator_list"])

    def st_AsyncFunctionDef(self, node):
        self.st_FunctionDef(node, is_async=True)

    def decorator_label(self, decorator):
        if decorator["_type"] == "Name":
            return decorator["id"]
        if decorator["_type"] == "Attribute":
            return decorator["attr"]
        if decorator["_type"] == "Call":
            return self.decorator_label(decorator["func"])
        return None

    def st_ClassDef(self, node):
        name = node["name"]
        base_names = []
        for base in node["bases"]:
            text = base["id"] if base["_type"] == "Name" else self.segment(base)
            if text is None:
                raise Unsupported("computed base class")
            base_names.append(text)
        parent = base_names[0] if base_names else None
        interfaces = base_names[1:]
        props, defaults, methods = [], [], []
        for statement in node["body"]:
            kind = statement["_type"]
            if kind in ("FunctionDef", "AsyncFunctionDef"):
                methods.append(statement)
            elif kind == "Assign":
                for target in statement["targets"]:
                    if target["_type"] != "Name":
                        raise Unsupported("computed class attribute")
                    props.append({"name": target["id"], "member": "static",
                                  "visibility": "public", "default": len(defaults)})
                    defaults.append(self.expr(statement["value"]))
            elif kind == "AnnAssign" and statement["target"]["_type"] == "Name":
                prop = {"name": statement["target"]["id"], "member": "static",
                        "visibility": "public", "default": None}
                if statement["value"] is not None:
                    prop["default"] = len(defaults)
                    defaults.append(self.expr(statement["value"]))
                props.append(prop)
            elif kind == "Pass":
                continue
            elif kind == "Expr" and statement["value"]["_type"] == "Constant":
                continue
            else:
                raise Unsupported("class body statement")
        link = self.b.lookup_class(parent) if parent else None
        links = (link,) if link is not None else ()
        clsnid = self.b.control("Class", defaults, links, name=name, parent=parent,
                                interfaces=interfaces, props=props)
        self.b.declare_class(name, clsnid)
        with self.b.body(clsnid):
            for method in methods:
                self.method(clsnid, method)
        self.decorate(name, clsnid, node["decorator_list"])

    def method(self, clsnid, node):
        labels = [self.decorator_label(d) for d in node["decorator_list"]]
        static = "staticmethod" in labels or "classmethod" in labels
        role = "method"
        if "property" in labels:
            role = "getter"
        if "setter" in labels:
            role = "setter"
        name = node["name"]
        if name == "__init__":
            role, name = "constructor", "__constructor"
        is_async = node["_type"] == "AsyncFunctionDef"
        generator = self.has_yield(node["body"])
        nid = self.b.control("Method", (), (clsnid,), name=name, role=role, static=static,
                             **{"async": is_async, "generator": generator})
        with self.b.body(nid):
            self.method_parameters(nid, node["args"], static)
            self.statements(node["body"])

    def method_parameters(self, owner, args, static):
        positional = args["posonlyargs"] + args["args"]
        if not static and positional:
            self.b.bind(positional[0]["arg"],
                        self.b.data("VarRef", scope="self", name="self"), local=True)
            if args["posonlyargs"]:
                args = {**args, "posonlyargs": args["posonlyargs"][1:]}
            else:
                args = {**args, "args": args["args"][1:]}
        self.parameters(owner, args)


def parse(path):
    try:
        done = subprocess.run(["python3", PARSER, path], capture_output=True, timeout=PARSE_TIMEOUT)
    except subprocess.TimeoutExpired:
        raise TranslationError("parser timed out") from None
    except OSError as error:
        raise TranslationError(f"cannot run the parser: {error}") from error
    if done.returncode != 0:
        lines = done.stderr.decode("utf-8", "replace").strip().splitlines()
        raise TranslationError("parse error", lines or ["no message"])
    try:
        return json.loads(done.stdout)
    except (ValueError, RecursionError) as error:
        raise TranslationError(f"unreadable parser output: {error}") from error


def translate_detailed(path):
    path = os.fspath(path)
    try:
        with open(path, "rb") as handle:
            source = handle.read().decode("utf-8", "replace")
    except OSError as error:
        raise TranslationError(f"cannot read the file: {error}") from error
    limit = sys.getrecursionlimit()
    sys.setrecursionlimit(max(limit, RECURSION))
    try:
        translator = Translator(parse(path), source)
        return translator.run(), translator.causes
    except RecursionError:
        raise TranslationError("program is nested too deeply") from None
    finally:
        sys.setrecursionlimit(limit)


def translate(path):
    return translate_detailed(path)[0]


def seed_files(directory):
    return sorted(os.path.join(base, name) for base, _, names in os.walk(directory)
                  for name in names if name.endswith(".py"))


def measure(directory, sample, seed):
    files = seed_files(directory)
    if len(files) > sample:
        files = random.Random(seed).sample(files, sample)
    refused = Counter()
    causes = Counter()
    nodes = opaque = done = 0
    for path in files:
        try:
            program, local = translate_detailed(path)
        except TranslationError as error:
            refused[re.sub(r"\d+", "N", str(error))[:110]] += 1
            continue
        done += 1
        nodes += len(program.nodes)
        opaque += sum(node.KIND == "Opaque" for node in program.nodes.values())
        causes.update(local)
    tried = len(files)
    print(f"files tried: {tried}")
    print(f"translated and valid: {done} ({100 * done / max(tried, 1):.1f}%)")
    print(f"mean nodes per program: {nodes / max(done, 1):.1f}")
    print(f"opaque ratio: {opaque}/{nodes} = {100 * opaque / max(nodes, 1):.2f}%")
    for title, counter in (("TranslationError", refused), ("causes behind Opaque", causes)):
        print(f"{title}: {sum(counter.values())}")
        for text, count in counter.most_common(15):
            print(f"  {count:5d}  {text}")
    return 0


def main(argv=None):
    parser = argparse.ArgumentParser(prog="python3 -m translation.python")
    parser.add_argument("file", nargs="?")
    parser.add_argument("--measure", metavar="DIR")
    parser.add_argument("--sample", type=int, default=300)
    parser.add_argument("--seed", type=int, default=1)
    options = parser.parse_args(argv)
    if options.measure:
        return measure(options.measure, options.sample, options.seed)
    if options.file is None:
        parser.error("a file or --measure is required")
    try:
        program = translate(options.file)
    except TranslationError as error:
        print(f"TranslationError: {error}", file=sys.stderr)
        return 1
    print(program.dumps(indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
