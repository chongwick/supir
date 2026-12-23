function f() {
  // Create a non-escaping object.
  var o = Object.create(null);
  __native_DeoptimizeNow();
  // Keep it alive.
  return o ? 1 : 0;
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1, f());
