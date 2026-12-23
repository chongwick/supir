function f(b, s, x) {
  if (!b) {
    return (x ? b : s * undefined) ? 1 : 42;
  }
}

function g(b, x) {
  return f(b, 'abc', x);
}

__native_PrepareFunctionForOptimization(g);
f(false, 0, 0);
g(true, 0);
__native_OptimizeFunctionOnNextCall(g);
assertEquals(42, g(false, 0));
