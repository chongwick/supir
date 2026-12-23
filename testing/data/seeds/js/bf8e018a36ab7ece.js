function foo(a) {
  for (var d in a) {
    delete a[1];
  }
}

__native_PrepareFunctionForOptimization(foo);
foo([1,2,3]);
foo([2,3,4]);
__native_OptimizeFunctionOnNextCall(foo);
foo([1,2,3]);
assertOptimized(foo);
