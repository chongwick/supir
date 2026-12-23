function g() {
  __native_CollectGarbage(42);
  return 43;
}
__native_NeverOptimizeFunction(g);

const o = { g: g };

function f(o, x) {
  var y = 42;
  if (x) y = 43;
  // Using CallProperty since plain calls are still unimplemented.
  o.g();
  return y;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(43, f(o, true));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(43, f(o, true));
