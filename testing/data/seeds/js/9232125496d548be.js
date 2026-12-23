function bar() {
  return 1;
}
function foo() {
  const x = bar();
  x >>> x;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
