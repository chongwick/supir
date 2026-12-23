const arr = (() => [])();
function getAt() {
  return Array.prototype.at;
}
function bar() {}
function foo(o) {
  o[0];
  return getAt().call(o, bar());
}
__native_PrepareFunctionForOptimization(getAt);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo(arr);
__native_OptimizeFunctionOnNextCall(foo);
foo(arr);
