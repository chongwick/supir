assertThrows(
    () => eval("function* g() { [yield {a = 42}] = []; }"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("function* g() { [yield* {a = 42}] = []; }"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("function* g() { ({x: yield {a = 42}} = {}); }"),
    SyntaxError,
    "Invalid shorthand property initializer");
