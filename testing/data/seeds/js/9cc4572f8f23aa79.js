function f() {
  __native_SetAllocationTimeout(1, 0, false);
  a = new Array(0);
  assertEquals(0, a.length);
  assertEquals(0, a.length);
  __native_SetAllocationTimeout(-1, -1, true);
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
