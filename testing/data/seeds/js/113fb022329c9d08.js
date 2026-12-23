const x = (-1).toLocaleString().padEnd(2 + 31 - 1, 'aa');

function test() {
  try {
    y = x;
  } catch (e) {
  }
  return y > -Infinity ? y : 0 - y;
}

__native_PrepareFunctionForOptimization(test);
assertEquals(NaN, test());
__native_OptimizeFunctionOnNextCall(test);
assertEquals(NaN, test());
