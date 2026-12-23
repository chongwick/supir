function foo() {
  for (let i = 0; i < 5; (() => i++)()) {}
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
