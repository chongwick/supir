function mul(x, y) {
  return (x * y) | 0;
}

__native_PrepareFunctionForOptimization(mul);
mul(0, 0);
mul(0, 0);
__native_OptimizeFunctionOnNextCall(mul);
assertEquals(0, mul(0, -1));
assertOptimized(mul);

function div(x, y) {
  return (x / y) | 0;
}

__native_PrepareFunctionForOptimization(div);
div(4, 2);
div(4, 2);
__native_OptimizeFunctionOnNextCall(div);
assertEquals(1, div(5, 3));
assertOptimized(div);
