function f(a) {
  return arguments[0];
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(undefined, f());
