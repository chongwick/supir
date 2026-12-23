function f() {
  var o = [{
    [Symbol.toPrimitive]() {}
  }];
  __native__DeoptimizeNow();
  return o.length;
}
__native_PrepareFunctionForOptimization(f);
assertEquals(1, f());
assertEquals(1, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1, f());
gc();
