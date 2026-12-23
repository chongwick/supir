assertThrows(
    () => eval("a, ...x = 1"),
    SyntaxError,
    "Unexpected token '...'");
assertThrows(
    () => eval("a, ...x, y"),
    SyntaxError,
    "Unexpected token '...'");
assertThrows(
    () => eval("if (a,) => {}"),
    SyntaxError,
    "Unexpected token ')'");
assertThrows(
    () => eval("while (a,) => {}"),
    SyntaxError,
    "Unexpected token ')'");
assertThrows(
    () => eval('"use strict"; ({a = 42}, ...eval) => {}'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
assertThrows(
    () => eval('"use strict"; (1, ...eval) => {}'),
    SyntaxError,
    "Invalid destructuring assignment target");
assertThrows(
    () => eval('"use strict"; (a, ...eval)'),
    SyntaxError,
    "Unexpected token '...'");
