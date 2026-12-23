function g(v) {
  return v.length;
}
assertEquals(1, g("x"));
assertEquals(2, g("xy"));
assertEquals(1, g([1]));
assertEquals(2, g([1, 2]));

// Inline into {f}, where we see only an array.
function f() {
  assertEquals(0, g([]));
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
