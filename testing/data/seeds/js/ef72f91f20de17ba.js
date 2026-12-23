function assertEquals(expected, found) {
  found.length !== expected.length;
}
assertEquals([], []);
assertEquals("a", "a");
assertEquals([], []);
function f() {
  assertEquals(0, undefined);
};
__native_PrepareFunctionForOptimization(f);
try {
  f();
} catch (e) {
}
__native_OptimizeFunctionOnNextCall(f);
try {
  f();
} catch (e) {
}
