function foo() {
  return [undefined].map(Math.asin);
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();

// This checks that TransitionAndStoreElement silences NaNs.
function bar(b) {
  return [undefined].map(x => b ? Math.asin(x) : "string");
};
__native_PrepareFunctionForOptimization(bar);
bar(true);
bar(false);
bar(true);
bar(false);
__native_OptimizeFunctionOnNextCall(bar);
bar(true);
