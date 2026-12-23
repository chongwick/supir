function f() {
  with ({ value:"foo" }) { return value; }
}
__native_PrepareFunctionForOptimization(f);
assertEquals("foo", f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals("foo", f());
