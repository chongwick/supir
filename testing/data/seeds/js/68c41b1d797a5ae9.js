let count = 0;

const view = new DataView(new ArrayBuffer(16));
function foo(arg) {
  for (var i = 0; i < arg.byteLength; i++) {
    arg.setInt8(i);
    count++;
  }
}
__native_PrepareFunctionForOptimization(foo);
foo(view);
__native_OptimizeMaglevOnNextCall(foo);
foo(view);

assertEquals(32, count);
