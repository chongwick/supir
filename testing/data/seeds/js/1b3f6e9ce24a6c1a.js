assertThrows(
    () => eval("({...{a = 42}} = {})"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({...[{a = 42}]} = {})"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({...{a = 42}}) => {}"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({...1} = {})"),
    SyntaxError,
    "`...` must be followed by an assignable reference in assignment contexts");
assertThrows(
    () => eval("({...[1]} = {})"),
    SyntaxError,
    "`...` must be followed by an assignable reference in assignment contexts");
assertThrows(
    () => eval("let { ...a b } = {}"),
    SyntaxError,
    "Unexpected identifier 'b'");
assertThrows(
    () => eval("let { ...a : 1 } = {}"),
    SyntaxError,
    "Unexpected token ':'");
assertThrows(
    () => eval("function f({ ...a : 1 }) {}"),
    SyntaxError,
    "Unexpected token ':'");
