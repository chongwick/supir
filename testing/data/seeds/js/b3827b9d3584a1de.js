function f(o, y) {
  return String(o);
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeMaglevOnNextCall(f);
assertEquals("1", f(1));
assertEquals("undefined", f(undefined));
assertEquals("null", f(null));
assertEquals("bla", f("bla"));
assertEquals("[object Object]", f({}));
assertEquals("Symbol(bla)", f(Symbol('bla')))
