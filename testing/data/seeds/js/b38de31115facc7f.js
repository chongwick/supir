var constantTypedArray = new Uint8Array(100);

function foo() {
  return constantTypedArray.length;
}
__native_PrepareFunctionForOptimization(foo);

foo();

__native_OptimizeFunctionOnNextCall(foo);
const a = foo();
assertEquals(100, a);
assertOptimized(foo);
