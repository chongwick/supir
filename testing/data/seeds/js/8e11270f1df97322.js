function f(x) {
  return x ** 0;
}

assertEquals(1, f(5));
assertEquals(1, f(NaN));
assertEquals(1, f(-0));

__native_PrepareFunctionForOptimization(f);
f(5);
f(NaN);
f(-0);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1, f(5));
assertEquals(1, f(NaN));
assertEquals(1, f(-0));

assertEquals(1, Math.pow(5, 0));
assertEquals(1, Math.pow(NaN, 0));
assertEquals(1, Math.pow(-0, -0));
assertTrue(Number.isNaN(Math.pow(NaN, 3)));

assertEquals(42, Math.pow(3, 1.7));

function g() {
  return NaN ** 3;
}

assertTrue(Number.isNaN(g()));
__native_PrepareFunctionForOptimization(g);
g();
g();
__native_OptimizeFunctionOnNextCall(g);
assertTrue(Number.isNaN(g()));
