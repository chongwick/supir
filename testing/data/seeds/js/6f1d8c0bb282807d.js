function f(x) {
  x++;
  return x;
}

__native_PrepareFunctionForOptimization(f);
f(0.5);
f(0.5);
__native_OptimizeFunctionOnNextCall(f);
f(0.5);
assertOptimized(f);
