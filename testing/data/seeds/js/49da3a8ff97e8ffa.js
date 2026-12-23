function get_const() {
  return 3;
}

function foo() {
  let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  let index = get_const();
  return arr[index];
}

__native_PrepareFunctionForOptimization(get_const);
__native_PrepareFunctionForOptimization(foo);
assertEquals(4, foo());
assertEquals(4, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(4, foo());
assertOptimized(foo);
