function foo() {
  return arguments[1][0] === arguments[0];
}

__native_PrepareFunctionForOptimization(foo);
assertFalse(foo(0, 0));
assertFalse(foo(0, 0));
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo, TypeError);
