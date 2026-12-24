from nodes.base import DataNode, DialectNode, Operand


class PythonNode(DialectNode):
    DIALECT = "python"
    NATIVE = frozenset(("python",))


class PyTuple(PythonNode, DataNode):
    KIND = "PyTuple"
    OPERANDS = (Operand("items", variadic=True),)
    DEGRADES = "ArrayLit holding the same items"

    def to_core(self, target, program):
        return [self.core("ArrayLit", self.operands)]


class PySet(PythonNode, DataNode):
    KIND = "PySet"
    OPERANDS = (Operand("items", variadic=True),)
    DEGRADES = "ArrayLit holding the same items"

    def to_core(self, target, program):
        return [self.core("ArrayLit", self.operands)]
