var a = new Float64Array(1);
function len(a) { return a.length; }
__native_PrepareFunctionForOptimization(len);
assertEquals(1, len(a));
assertEquals(1, len(a));
__native_OptimizeFunctionOnNextCall(len);
assertEquals(1, len(a));
assertOptimized(len);
