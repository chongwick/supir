var foo = 0;

function bar() {
  var baz = 0 - {};
  if (foo > 24) return baz * 0;
};
__native_PrepareFunctionForOptimization(bar);
bar();
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
