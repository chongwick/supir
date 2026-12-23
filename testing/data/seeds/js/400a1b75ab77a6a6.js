let a = [0, 1, , 2];
function foo(i) {
  return (a[i] + 4294967295) | 0;
}

__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
foo(1);
assertTrue(isOptimized(foo));
assertEquals(0, foo(2));
assertFalse(isOptimized(foo));
