let x = NaN;

// Creating a NaN with non-canonical bit-pattern.
let dv = new DataView(new ArrayBuffer(8));
dv.setInt32(0, 0x7ff80000);
dv.setInt32(4, 0x000ff000);
let custom_nan = dv.getFloat64(0);

function foo() {
  x = custom_nan;
  x = custom_nan;
}

__native_PrepareFunctionForOptimization(foo);
// Not collecting feedback so that the runtime doesn't decide that the field
// isn't constant because of nan bit pattern changes.

__native_OptimizeMaglevOnNextCall(foo);
foo(NaN);
assertMaglevved(foo);
assertEquals(x, NaN);
assertEquals(x, custom_nan);
