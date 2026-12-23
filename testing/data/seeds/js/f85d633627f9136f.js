function f(a, x) {
  a.shift(2, a.length = 2);
  a[0] = x;
};
__native_PrepareFunctionForOptimization(f);
f([], 1.1);
f([1], 1.1);
__native_OptimizeFunctionOnNextCall(f);
f([1], 1.1);
