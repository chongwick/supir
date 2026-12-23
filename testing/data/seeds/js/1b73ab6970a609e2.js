function foo() {
  return [] | 0 && values[0] || false;
};
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
try {
  foo();
} catch (e) {}
