assertThrows(
    () => eval("+({a = 42}) = 1"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("+{a = 42} = 1"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("++{a = 42}"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({a = 42}++)"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({a = 42}.f() &&= 1)"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({a = 42}.f`` = 1)"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("[{a = 42}.f() = 1] = []"),
    SyntaxError,
    "Invalid shorthand property initializer");
