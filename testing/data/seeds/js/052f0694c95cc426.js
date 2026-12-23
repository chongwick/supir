function foo(size) {
  let a = new Uint8Array(size);
  return a.length;
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(100, foo(100));

__native_OptimizeFunctionOnNextCall(foo);
const val1 = foo(100);
assertEquals(100, val1);
assertOptimized(foo);

Object.defineProperty(Uint8Array.prototype, 'length',
                      {get: () => { return 3; }});

assertUnoptimized(foo);

const val2 = foo(100);
assertEquals(3, val2);
