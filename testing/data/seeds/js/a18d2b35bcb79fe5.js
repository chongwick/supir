function foo(buffer) {
  let a = new Uint8Array(buffer);
  return a.length;
}

let ab = new ArrayBuffer(100, {maxByteLength: 200});
__native_PrepareFunctionForOptimization(foo);
assertEquals(100, foo(ab));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(100, foo(ab));
assertOptimized(foo);

ab.resize(200);

assertEquals(200, foo(ab));
assertOptimized(foo);
