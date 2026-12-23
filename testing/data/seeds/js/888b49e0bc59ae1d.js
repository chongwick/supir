let x = 1;
let f = new Function("x = 2; return x;");
__native_PrepareFunctionForOptimization(f);
assertEquals(2, f());
__native_OptimizeMaglevOnNextCall(f);
assertEquals(2, f());
