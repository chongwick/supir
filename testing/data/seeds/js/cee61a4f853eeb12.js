function bar() {
  return 3;
}

function foo() {
  let arr = [0, 2, 4, 8, 16, 32];
  let index = bar();
  return arr[index];
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals(8, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(8, foo());
