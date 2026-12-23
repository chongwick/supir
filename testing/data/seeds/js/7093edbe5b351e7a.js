assertThrows(
    () => eval('(function f(implements, eval) { "use strict"; })'),
    SyntaxError,
    "Unexpected strict mode reserved word");
assertThrows(
    () => eval('(implements, eval) => { "use strict"; }'),
    SyntaxError,
    "Unexpected strict mode reserved word");
assertThrows(
    () => eval('(function f(eval, implements) { "use strict"; })'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
assertThrows(
    () => eval('(eval, implements) => { "use strict"; }'),
    SyntaxError,
    "Unexpected eval or arguments in strict mode");
assertThrows(
    () => eval("([a.b], 1) => {}"),
    SyntaxError,
    "Illegal property in declaration context");
assertThrows(
    () => eval("function* g() { (b = yield a, 1) => {}; }"),
    SyntaxError,
    "Yield expression not allowed in formal parameter");
