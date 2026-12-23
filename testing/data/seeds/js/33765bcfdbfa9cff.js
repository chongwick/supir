let ab = new ArrayBuffer(100);
let dv = new DataView(ab);

// --max-maglev-inlined-bytecode-size-small=0 prevents this from getting eagerly inlined.
function getDataView() {
  return dv;
}
__native_PrepareFunctionForOptimization(getDataView);

var g1 = 80;
var g2 = 70;
// Make these not const.
g1 = 81;
g2 = 71;

function foo() {
  g1 = getDataView().byteLength;
  // Reading the byteLength the second time should be optimized out.
  g2 = getDataView().byteLength;
}
__native_PrepareFunctionForOptimization(foo);

foo();

__native_OptimizeMaglevOnNextCall(foo);
foo();

assertEquals(100, g1);
assertEquals(100, g2);
