function foo() {
  const x = [949191.9465765564][4];
  return ((x >>> x) + -1000000000000.0) | 0;
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
