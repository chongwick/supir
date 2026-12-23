function foo() {
  return Math.clz32(12.34);
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
