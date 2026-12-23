function bar() {
  return arguments;
}
function foo() {
  let v = bar();
  bar(v);
}
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
