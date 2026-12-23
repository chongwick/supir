function f(x) {
  return x + 1;
}

__native_PrepareFunctionForOptimization(f);
f(0);
__native_OptimizeFunctionOnNextCall(f);

f(1);
assertOptimized(f, undefined, false);

f(1);
assertOptimized(f, undefined, false);
