function foo(b) {
  var x = -0;
  var y = -0x80000000;

  if (b) {
    x = -1;
    y = 1;
  }

  return (x - y) == -0x80000000;
}

__native_PrepareFunctionForOptimization(foo);
assertFalse(foo(true));
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo(false));
