function foo(y) {
  return 0 * y;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(1 / foo(-42), -Infinity);
assertEquals(1 / foo(-42), -Infinity);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1 / foo(-42), -Infinity);

function bar(x) {
  return x * 0;
};
__native_PrepareFunctionForOptimization(bar);
assertEquals(Infinity, 1 / bar(5));
assertEquals(Infinity, 1 / bar(5));
__native_OptimizeFunctionOnNextCall(bar);
assertEquals(-Infinity, 1 / bar(-5));
