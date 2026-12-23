var o = {};
function bar(o) {
  return 1 + (o.t ? 1 : 2);
}
function foo() {
  bar(o);
};
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
