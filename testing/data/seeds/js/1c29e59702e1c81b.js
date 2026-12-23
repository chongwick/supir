function foo() {
  try {
    throw null;
  } catch (x) {
  } finally {
    return;
  }
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
