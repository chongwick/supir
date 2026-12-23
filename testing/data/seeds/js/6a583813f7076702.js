const ys = [0,1,2];

function g() {
  __native_CollectGarbage(42);
  return [0,1,2];
}
__native_NeverOptimizeFunction(g);

const o = { g: g };

function f(o) {
  // Using CallProperty since plain calls are still unimplemented.
  return o.g();
}

__native_PrepareFunctionForOptimization(f);
assertEquals(ys, f(o));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(ys, f(o));
