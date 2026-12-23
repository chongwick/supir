Object.defineProperty(Uint8Array.prototype, 'length',
                      {get: () => { return 3; }});

function foo(size) {
  let a = new Uint8Array(size);
  return a.length;
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(3, foo(100));

__native_OptimizeFunctionOnNextCall(foo);
const val = foo(100);
assertEquals(3, val);
assertOptimized(foo);
