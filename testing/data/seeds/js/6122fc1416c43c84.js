assertThrows(
    () => eval("class C { static x = 010; }\n020;"),
    SyntaxError,
    "Octal literals are not allowed in strict mode.");
assertThrows(
    () => eval("class C { static { 010; } }\n020;"),
    SyntaxError,
    "Octal literals are not allowed in strict mode.");
assertThrows(
    () => eval("class C { x = 010; }\n020;"),
    SyntaxError,
    "Octal literals are not allowed in strict mode.");
assertThrows(
    () => eval('class C { static x = "\\01"; }\n020;'),
    SyntaxError,
    "Octal escape sequences are not allowed in strict mode.");
assertThrows(
    () => eval('!function() { "use strict"; return 010; }\n020;'),
    SyntaxError,
    "Octal literals are not allowed in strict mode.");
assertThrows(
    () => eval('!function() { "use strict"; return "\\01"; }\n020;'),
    SyntaxError,
    "Octal escape sequences are not allowed in strict mode.");
assertThrows(
    () => eval('function f() { "use strict"; return 010; }\n020;'),
    SyntaxError,
    "Octal literals are not allowed in strict mode.");
assertThrows(
    () => eval('function outer() { function f() { "use strict"; return 010; }\n020; }'),
    SyntaxError,
    "Octal literals are not allowed in strict mode.");
assertThrows(
    () => eval('function outer() { () => { "use strict"; return 010; }\n020; }'),
    SyntaxError,
    "Octal literals are not allowed in strict mode.");
assertThrows(
    () => eval('(() => { "use strict"; return 010; })\n020;'),
    SyntaxError,
    "Octal literals are not allowed in strict mode.");
assertThrows(
    () => eval('() => { "\\01"; "use strict"; var x; let x; }'),
    SyntaxError,
    "Octal escape sequences are not allowed in strict mode.");
assertThrows(
    () => eval('function f() { "\\01"; "use strict"; { let x; { var x; } } }'),
    SyntaxError,
    "Octal escape sequences are not allowed in strict mode.");
