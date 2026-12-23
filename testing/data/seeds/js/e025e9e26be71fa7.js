let ta = new Uint32Array(10);

function foo() {
  return ta.length;
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(10, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(10, foo());
assertOptimized(foo);

Object.defineProperty(ta, 'length',
                      { set: (x) => {}, configurable: true, enumerable: true });
assertUnoptimized(foo);
assertEquals(undefined, foo());
