function h() { return 42; }
function g(x, y) {
  if (x == 0) {
    __native_DeoptimizeNow();
  }
  return x + (y | 17);
}

function f(x, y) {
  return h(x) + g(x) * y;
}

__native_PrepareFunctionForOptimization(h);
__native_PrepareFunctionForOptimization(g);
__native_PrepareFunctionForOptimization(f);
assertEquals(108, f(5, 3));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(108, f(5, 3));
assertOptimized(f);
assertEquals(93, f(0, 3));
assertUnoptimized(f);
