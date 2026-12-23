let x = 1;
let f = eval("let y = 20; (function() { y; return function() { return x } })");
// Keep g in f alive to keep its outer scope chain alive.
let g = f();
// Flush and recompile f, which will try to reuse the scope info chain attached
// to g. Verify that we don't get a clash between the eval scope and the script
// scope.
__native_ForceFlush(f);
f();
