{
  function test(a, b, c) {
    let x = BigInt.asUintN(64, a + b);
    console.log(x);
    try {
      return BigInt.asUintN(64, x + c);
    } catch(_) {
      return x;
    }
  }

  __native_PrepareFunctionForOptimization(test);
  test(3n, 4n, 5n);
  test(6n, 7n, 8n);
  test(9n, 2n, 1n);
  __native_OptimizeFunctionOnNextCall(test);
  test(1n, 2n, 3n);
  test(3n, 2n, 1n);

  assertEquals(6n, test(1n, 3n, 2n));
  assertEquals(5n, test(2n, 3n, 2));
}
