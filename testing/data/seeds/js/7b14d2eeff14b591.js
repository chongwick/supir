eval("function f(b) { return [ " + ",".repeat(4000) + " ...b ] }");

__native_PrepareFunctionForOptimization(f);
f([1, 2, 3]);
let arr = f([1, 2, 3]);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(arr, f([1, 2, 3]));
assertOptimized(f);
