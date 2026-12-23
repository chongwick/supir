function f(o) {
  return Boolean(o);
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeMaglevOnNextCall(f);
assertEquals(false, f());
assertEquals(false, f(false));
assertEquals(true, f(true));
assertEquals(true, f(1));
assertEquals(false, f(0));
assertEquals(false, f(undefined));
assertEquals(false, f(null));
assertEquals(true, f("bla"));
assertEquals(false, f(""));
assertEquals(true, f({}));
assertEquals(true, f(Symbol('bla')));
