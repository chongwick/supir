function bar() {}
bar({ a: new Proxy({}, {}) });
function foo(x) { x.a.b == ""; }
var x = {a: {b: "" }};
__native_PrepareFunctionForOptimization(foo);
foo(x);
foo(x);
__native_OptimizeFunctionOnNextCall(foo);
foo(x);
