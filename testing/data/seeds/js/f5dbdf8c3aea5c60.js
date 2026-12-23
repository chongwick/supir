function f(a, b) {
   return a + b;
}
__native_PrepareFunctionForOptimization(f);
__native_OptimizeMaglevOnNextCall(f);
f(1);
