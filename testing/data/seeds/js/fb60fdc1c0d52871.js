function f(a, b, c) {
  return a - b * c;
}

function g(a, b, c) {
  return a * b - c;
}

function h(a, b, c, d) {
  return a * b - c * d;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(-5.41, f(1.1, 2.1, 3.1));
assertEquals(-5.41, f(1.1, 2.1, 3.1));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(-5.41, f(1.1, 2.1, 3.1));

__native_PrepareFunctionForOptimization(g);
assertEquals(8.36, g(2.2, 3.3, -1.1));
assertEquals(8.36, g(2.2, 3.3, -1.1));
__native_OptimizeFunctionOnNextCall(g);
assertEquals(8.36, g(2.2, 3.3, -1.1));

__native_PrepareFunctionForOptimization(h);
assertEquals(-1.5, h(1.5, 3.0, 12, 0.5));
assertEquals(-1.5, h(1.5, 3.0, 12, 0.5));
__native_OptimizeFunctionOnNextCall(h);
assertEquals(-1.5, h(1.5, 3.0, 12, 0.5));
