function foo(i) {
  let x;

  let a = [1.1, 1.1, 1.1];
  a[0] = a[i];
  x = a[0];

  a = [1.1, 1.1, 1.1];
  a[0] = a[i];
  x = a[0];

  return x;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1.1, foo('0'));
assertEquals(1.1, foo('0'));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1.1, foo('0'));
