function foo(n) {
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    if (i == n) {
      sum = 0x4e000000;
    }
    sum + 2;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo(1000));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo(1000));
assertEquals(0x4e000000, foo(8));
assertEquals(0x4e000000, foo(9));
