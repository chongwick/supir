function mul (a, b) {
  return a * b;
}

__native_PrepareFunctionForOptimization(mul);
mul(-1, -1);
mul(0x80000001|0, -1);
mul(0x80000001|0, -1);
__native_OptimizeFunctionOnNextCall(mul);
mul(0, -1);
__native_PrepareFunctionForOptimization(mul);
__native_OptimizeFunctionOnNextCall(mul);
mul(0, -1);

assertOptimized(mul);
gc();
