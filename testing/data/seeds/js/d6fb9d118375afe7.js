function f(a, x) {
  a.shift();
  a[0] = x;
};
__native_PrepareFunctionForOptimization(f);
f([1], 1.1);
f([1], 1.1);
__native_OptimizeFunctionOnNextCall(f);
f([1], 1.1);
