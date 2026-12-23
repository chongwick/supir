function foo() {
  let ta = (() => new Uint8Array(100))();
  return ta.length;
}
__native_PrepareFunctionForOptimization(foo);

const v1 = foo();
assertEquals(100, v1);

__native_OptimizeFunctionOnNextCall(foo);
const v2 = foo();
assertEquals(100, v2);
