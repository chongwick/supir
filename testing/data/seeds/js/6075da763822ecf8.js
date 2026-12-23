let ta = new Uint32Array(10);

Object.defineProperty(ta, 'length',
                      { set: (x) => {}, configurable: true, enumerable: true });

function foo() {
  return ta.length;
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(undefined, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
assertOptimized(foo);
