const ab = new ArrayBuffer(100);
const rab = new ArrayBuffer(100, {maxByteLength: 200});

function foo(buffer) {
  const ta = (() => new Int32Array(buffer))();
  return ta.length;
}
__native_PrepareFunctionForOptimization(foo);

// Make the length access polymorphic with RAB/GSAB and non-RAB/GSAB
// TypedArrays.
assertEquals(25, foo(ab));
assertEquals(25, foo(rab));

__native_OptimizeFunctionOnNextCall(foo);

assertEquals(25, foo(ab));
assertEquals(25, foo(rab));
