assertThrows(
    () => eval("false ? 1 : () => {} ? 2 : 3"),
    SyntaxError,
    "Unexpected token '?'");
assertThrows(
    () => eval("false ? 1 : x => {} ? 2 : 3"),
    SyntaxError,
    "Unexpected token '?'");
assertThrows(
    () => eval("false ? 1 : async () => {} ? 2 : 3"),
    SyntaxError,
    "Unexpected token '?'");
assertThrows(
    () => eval("false ? 1 : async x => {} ? 2 : 3"),
    SyntaxError,
    "Unexpected token '?'");
assertThrows(
    () => eval("function* g() { return false ? 1 : yield\n ? 2 : 3; }"),
    SyntaxError,
    "Unexpected token '?'");
assertThrows(
    () => eval("true ? () => {} : () => {} ? 2 : 3"),
    SyntaxError,
    "Unexpected token '?'");
