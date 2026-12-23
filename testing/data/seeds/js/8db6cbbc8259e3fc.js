var o = {}
var p = {foo: 1.5}

function g(x) { return x.foo === +x.foo; }

__native_PrepareFunctionForOptimization(g);
assertEquals(false, g(o));
assertEquals(false, g(o));
__native_OptimizeFunctionOnNextCall(g);
assertEquals(false, g(o));  // Still fine here.
assertEquals(true, g(p));
__native_PrepareFunctionForOptimization(g);
__native_OptimizeFunctionOnNextCall(g);
assertEquals(false, g(o));  // Confused by type feedback.
