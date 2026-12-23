function makeAccessor(key) {
  return {
    get(o) { return o[key]; },
    set(o, v) { o[key] = v; },
  };
}

// Turns the (computed, non-internalized) string into a ThinString in place.
const key = __native_ConstructThinString('__props$' + 'abcdefghij0123456789');
const acc = makeAccessor(key);
const o = {};

__native_PrepareFunctionForOptimization(acc.set);
acc.set(o, 1);
acc.set(o, 2);
__native_OptimizeFunctionOnNextCall(acc.set);
acc.set(o, 3);
assertOptimized(acc.set);
assertEquals(3, o[key]);

__native_PrepareFunctionForOptimization(acc.get);
assertEquals(3, acc.get(o));
assertEquals(3, acc.get(o));
__native_OptimizeFunctionOnNextCall(acc.get);
assertEquals(3, acc.get(o));
assertOptimized(acc.get);
