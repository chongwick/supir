function empty() {
}
var a = new Float64Array(4);
function foo() {
  var v = a[2];
  empty(- Math.min(v, v));
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
