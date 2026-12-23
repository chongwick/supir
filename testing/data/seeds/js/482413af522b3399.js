assertThrows(
    () => eval('let f = (eval) => { "use strict"; let x; let x; };'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
assertThrows(
    () => eval('let f = eval => { "use strict"; let x; let x; };'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
assertThrows(
    () => eval('let f = (arguments) => { "use strict"; let x; let x; };'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
assertThrows(
    () => eval('let f = (implements) => { "use strict"; function g(a, a) {} };'),
    SyntaxError,
    "Unexpected strict mode reserved word");
