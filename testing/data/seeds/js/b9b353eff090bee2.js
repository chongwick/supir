function foo() {
  return __native_MajorGCForCompilerTesting();
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeMaglevOnNextCall(foo);
foo();
