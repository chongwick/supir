function foo(f) {
  f.caller;
}
function bar(f) {
  new foo(f);
};
__native_PrepareFunctionForOptimization(bar);
bar(function() {});
__native_OptimizeFunctionOnNextCall(bar);
bar(function() {});
