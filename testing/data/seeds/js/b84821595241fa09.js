function f(o) {
  return o.x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(f({x : 2}), 2);
assertEquals(f({x : 2}), 2);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(f({x : 2}), 2);
assertEquals(f({y : 1, x  : 3}), 3);
