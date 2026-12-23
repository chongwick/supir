function f(x) {
  return x === +x;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(false, f(undefined));
assertEquals(false, f(undefined));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(false, f(undefined));  // Interestingly this fails right away.
