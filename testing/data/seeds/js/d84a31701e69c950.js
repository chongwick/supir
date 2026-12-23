function foo(p) { return p.finally(x => x); }

const a = Promise.resolve(1);

__native_PrepareFunctionForOptimization(foo);
foo(a);
foo(a);
__native_OptimizeFunctionOnNextCall(foo);
foo(a);

let custom_then_called = false;
a.__proto__.then = function() { custom_then_called = true; }
foo(a);
assertTrue(custom_then_called);
