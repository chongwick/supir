function sum(a, b) {
  return a + b;
};
__native_PrepareFunctionForOptimization(sum);
function test(x, y, expectNaN) {
  __native_PrepareFunctionForOptimization(sum);
  for (var i = 0; i < 5; i++) {
    assertEquals(expectNaN, isNaN(sum(x, y)));
  }
  __native_OptimizeFunctionOnNextCall(sum);
  assertEquals(expectNaN, isNaN(sum(x, y)));
}

test(0, 1, false);
test(0, undefined, true);
