function foo(size) {
  let a = new Uint8Array(size);
  let b = a.length;
  __native_DeoptimizeNow();
  return b;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(100, foo(100));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(100, foo(100));
