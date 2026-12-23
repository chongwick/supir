function foo(a) {
  return a[0] >>> 0 > 0;
};
__native_PrepareFunctionForOptimization(foo);
var a = new Uint32Array([4]);
var b = new Uint32Array([0x80000000]);
assertTrue(foo(a));
assertTrue(foo(a));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(b));
