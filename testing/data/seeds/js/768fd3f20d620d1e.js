function foo(a) {
  for (var [] of a.entries()) {
  }
}
__native_PrepareFunctionForOptimization(foo);
foo([1]);
__native_OptimizeFunctionOnNextCall(foo);
foo([1]);

function bar() {
  new Map(['bar'].entries());
}

__native_PrepareFunctionForOptimization(bar);
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
