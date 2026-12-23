function foo(x) {
  return __native_VerifyType(x * x);
}

__native_PrepareFunctionForOptimization(foo);
foo(42);
__native_OptimizeFunctionOnNextCall(foo);
foo(42);
