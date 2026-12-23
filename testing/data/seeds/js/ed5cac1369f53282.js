var filler = "/*" + new Array(1024).join('x') + "*/";

// Snippet trying to switch to strict mode.
var strict = '"use strict"; with({}) {}';

// Test switching to strict mode after string literal.
assertThrows('function f() { "use sanity";' + strict + '}');
assertThrows('function f() { "use sanity";' + strict + filler + '}');

// Test switching to strict mode after function declaration.
// We must use eval instead of assertDoesNotThrow here to make sure that
// lazy parsing is triggered. Otherwise the bug won't reproduce.
eval('function f() { function g() {}' + strict + '}');
eval('function f() { function g() {}' + strict + filler + '}');
