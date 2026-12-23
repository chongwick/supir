function f() {
  return [-6.5].includes(0, -10);
}

__native_PrepareFunctionForOptimization(f);
assertFalse(f());
assertFalse(f());
__native_OptimizeFunctionOnNextCall(f);
assertFalse(f());
