__native_EnsureFeedbackVectorForFunction(foo);
function foo(x) {
  return x * (x == 1);
};
__native_PrepareFunctionForOptimization(foo);
foo(0.5);
foo(1.5);
__native_OptimizeFunctionOnNextCall(foo);
foo(1.5);
assertOptimized(foo);
