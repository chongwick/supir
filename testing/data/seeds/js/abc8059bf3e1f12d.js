function bar(x) {
  return arguments.length;
}
function foo() {
  bar();
}
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
