assertThrows(
    () => eval("[{a = 42}.f()] = []"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("[!{a = 42}] = []"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("[{a = 42} + 1] = []"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("[{a = 42} ? 1 : 2] = []"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("[{a = 42}?.b] = []"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({x: {a = 42} + 1} = {})"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({a = 42}.b) => {}"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({a = 42} + 1) => {}"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("(!{a = 42}) => {}"),
    SyntaxError,
    "Invalid shorthand property initializer");
