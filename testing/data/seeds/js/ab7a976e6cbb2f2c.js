function foo(x) {
  x = +x;
  return (x > 0) ? x : 0 - x;
}

__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(-1);
foo(0);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(2147483648, foo(-2147483648));
