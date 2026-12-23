function foo() {
  return Array.prototype.sort.bind([]);
}

function bar() {
  return foo();
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
bar();
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
