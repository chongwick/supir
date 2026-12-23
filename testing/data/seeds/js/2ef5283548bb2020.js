var arr = [1, 2, 3];

function test_for_in(a, b) {
  let s = a + b;
  for (x in arr) {}
  return s;
}

__native_PrepareFunctionForOptimization(test_for_in);
assertEquals(3, test_for_in(1, 2));
__native_OptimizeFunctionOnNextCall(test_for_in);
assertEquals(3, test_for_in(1, 2));
assertOptimized(test_for_in);
