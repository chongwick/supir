const a = new Uint8Array();
function foo() {
  return ArrayBuffer.isView(a);
}
assertTrue(foo());
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo());
