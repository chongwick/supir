function g(v) {
  Math.min(v);
}

function h(v) {
  return v + 2.5;
}

function f(c, x, y) {
  let p = c ? x + 0.5 : y + 1.5;
  g(p);
  let r = h(p);
  return (p | 0) + r;
}

__native_PrepareFunctionForOptimization(g);
__native_PrepareFunctionForOptimization(h);
__native_PrepareFunctionForOptimization(f);
__native_DisableEagerInlining(g);
__native_DisableEagerInlining(h);
assertEquals(5, f(true, 1, 2));
assertEquals(9, f(false, 1, 2));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(5, f(true, 1, 2));
assertEquals(9, f(false, 1, 2));
