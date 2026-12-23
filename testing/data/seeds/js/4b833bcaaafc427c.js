var val = new DataView(new ArrayBuffer());
function foo() {
  return ArrayBuffer.isView(val);
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo());
