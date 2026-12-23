function g() { return { val: new.target }; }
function f() { return (new g()).val; }

__native_PrepareFunctionForOptimization(f);
assertEquals(g, f());
assertEquals(g, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(g, f());
