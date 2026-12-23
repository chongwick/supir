function foo() {
  try {
    Map.prototype.delete.call();
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
