function f() {
  assertEquals(-1.0, Math.round(-1.5));
  assertEquals(-2.0, Math.round(-2.5));
  assertEquals(-1.0, Math.round(-0.5000000000000001));
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
assertOptimized(f);
