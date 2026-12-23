var a = new Int8Array(100);

function has(i) {
  return i in a;
};
__native_PrepareFunctionForOptimization(has);
assertTrue(has(0));
assertTrue(has(0));
__native_OptimizeFunctionOnNextCall(has);
assertTrue(has(0));
assertTrue(has(1));

function get(i) {
  return a[i];
};
__native_PrepareFunctionForOptimization(get);
assertEquals(0, get(0));
assertEquals(0, get(0));
__native_OptimizeFunctionOnNextCall(get);
assertEquals(0, get(0));
assertEquals(0, get(1));

function set(i) {
  return a[i] = 42 + i;
};
__native_PrepareFunctionForOptimization(set);
assertEquals(42, set(0));
assertEquals(42, a[0]);
assertEquals(42, set(0));
assertEquals(42, a[0]);
__native_OptimizeFunctionOnNextCall(set);
assertEquals(42, set(0));
assertEquals(42, a[0]);
assertEquals(43, set(1));
assertEquals(43, a[1]);
