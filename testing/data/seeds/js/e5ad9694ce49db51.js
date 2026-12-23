function foo() {
  const x = foo[6];
  Array(x, -  x >>> x);
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
