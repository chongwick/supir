function foo(x) {
  return new x();
}

__native_PrepareFunctionForOptimization(foo);
foo(Object);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo, TypeError);
