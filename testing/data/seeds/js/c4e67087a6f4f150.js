let f = new Function("boom");

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(f, ReferenceError);
