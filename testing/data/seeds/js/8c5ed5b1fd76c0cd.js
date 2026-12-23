function foo() {
  for (let i = 0; i < 5; i++) {
    // Only allocate feedback vector after the first round so that we get Smi
    // feedback for the modulus operation.
    if (i == 1) __native_PrepareFunctionForOptimization(foo);
    1 == new Date(42).getMilliseconds() % i;
  }
}

foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
