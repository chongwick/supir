function foo(size) {
  let a = new Uint8Array(size);
  let s = "hello";
  return s.startsWith("h", a.length);
}
__native_PrepareFunctionForOptimization(foo);
foo(0);
__native_OptimizeFunctionOnNextCall(foo);
foo(0);

assertTrue(foo(0));
assertFalse(foo(1));
assertOptimized(foo);
