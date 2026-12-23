assertThrows(
    () => eval("class A { m() { return super?.x; } }"),
    SyntaxError,
    "Invalid optional chain from super property");
assertThrows(
    () => eval("class A { m() { return super?.['x']; } }"),
    SyntaxError,
    "Invalid optional chain from super property");
assertThrows(
    () => eval("class A extends Object { constructor() { super?.(); } }"),
    SyntaxError,
    "Invalid optional chain from super property");
