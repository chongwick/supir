function f(a) {
  return Math.sign(+a) < 2;
}

__native_PrepareFunctionForOptimization(f);
f(NaN);
f(NaN);
__native_OptimizeFunctionOnNextCall(f);
assertFalse(f(NaN));
