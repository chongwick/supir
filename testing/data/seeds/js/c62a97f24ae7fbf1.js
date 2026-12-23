let g;

function test() {
  const ten = 10;
  const x = 10 / ten;
  const y = Math.floor(x);
  g = x;
  return y + 1;
}

__native_PrepareFunctionForOptimization(test);
assertEquals(2, test());
__native_OptimizeFunctionOnNextCall(test);
assertEquals(2, test());
