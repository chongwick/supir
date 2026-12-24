import ast
import json
import sys


def encode_number(value):
    if value != value:
        return "nan"
    if value == float("inf"):
        return "inf"
    if value == float("-inf"):
        return "-inf"
    return value


def encode_constant(value):
    if value is None:
        return {"k": "none"}
    if value is True or value is False:
        return {"k": "bool", "v": value}
    if isinstance(value, bool):
        return {"k": "bool", "v": bool(value)}
    if isinstance(value, int):
        return {"k": "int", "v": value}
    if isinstance(value, float):
        return {"k": "float", "v": encode_number(value)}
    if isinstance(value, complex):
        return {"k": "complex", "re": encode_number(value.real),
                "im": encode_number(value.imag)}
    if isinstance(value, str):
        return {"k": "str", "v": value}
    if isinstance(value, bytes):
        return {"k": "bytes", "v": value.decode("latin-1")}
    if value is Ellipsis:
        return {"k": "ellipsis"}
    return {"k": "other", "v": repr(value)}


def convert(node):
    if isinstance(node, ast.AST):
        out = {"_type": type(node).__name__}
        if isinstance(node, ast.Constant):
            out["value"] = encode_constant(node.value)
        else:
            for field, value in ast.iter_fields(node):
                out[field] = convert(value)
        end_lineno = getattr(node, "end_lineno", None)
        if getattr(node, "lineno", None) is not None and end_lineno is not None:
            out["_pos"] = [node.lineno, node.col_offset, end_lineno, node.end_col_offset]
        return out
    if isinstance(node, list):
        return [convert(item) for item in node]
    return node


def main():
    path = sys.argv[1]
    with open(path, "rb") as handle:
        data = handle.read()
    source = data.decode("utf-8", "replace")
    tree = ast.parse(source)
    sys.stdout.write(json.dumps(convert(tree)))


try:
    main()
except SyntaxError as error:
    sys.stderr.write(f"{error}\n")
    sys.exit(1)
except Exception as error:
    sys.stderr.write(f"{type(error).__name__}: {error}\n")
    sys.exit(1)
