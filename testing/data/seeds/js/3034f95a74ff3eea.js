function f(x) {
  return ~~x;
}

__native_PrepareFunctionForOptimization(f);
f(42);
f(42);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(42, f(42));
assertEquals(42, f(42.5));
assertEquals(1/0, 1/f(-0));
assertEquals(-1, f(0xffffffff));
assertEquals(0, f(undefined));
assertEquals(0, f("abc"));
