assertThrows(
    () => eval('function f(eval) { "use strict"; break; }'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
assertThrows(
    () => eval('function f(a, a) { "use strict"; break; }'),
    SyntaxError,
    "Duplicate parameter name not allowed in this context");
assertThrows(
    () => eval('function f(eval, a = 1) { "use strict"; }'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
assertThrows(
    () => eval('let f = (eval, a = 1) => { "use strict"; };'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
assertThrows(
    () => eval('let f = (eval) => { "use strict"; break; };'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
