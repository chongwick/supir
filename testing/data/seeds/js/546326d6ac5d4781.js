function bar() {
  const x = 0;
  return BigInt(x * -1);
}

__native_PrepareFunctionForOptimization(bar);
assertEquals(0n, bar());
__native_OptimizeFunctionOnNextCall(bar);
assertEquals(0n, bar());

function foo() {
  let result = 0n;
  let obj = {i: 0};
  for (; obj.i < 1; ++obj.i) {
    result += BigInt(obj.i * -2);
  }
  return result;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0n, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0n, foo());
