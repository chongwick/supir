let ab = new ArrayBuffer(100);
let dv = new DataView(ab);

var g1 = 80;
var g2 = 70;
// Make these not const.
g1 = 81;
g2 = 71;

function foo(dv) {
  g1 = dv.byteLength;
  // Reading the byteLength the second time should be optimized out.
  g2 = dv.byteLength;
}
__native_PrepareFunctionForOptimization(foo);

foo(dv);

__native_OptimizeMaglevOnNextCall(foo);
foo(dv);

assertEquals(100, g1);
assertEquals(100, g2);
