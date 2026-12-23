function foo() {
  let x = { pi: Math.PI };
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
