function bar() {}
__native_NeverOptimizeFunction(bar);

// We'll create a graph with a store to a fixed double array, where the store
// will be out of bounds but we won't have realized it yet during escape
// analysis, and when calling FixedDoubleArray::OffsetOfElementAt, we'll have an
// overflow that will produce an offset of 0.
const overflow_target = 0x100000000;
const offset_times_8 = overflow_target - 8;
const offset = offset_times_8 / 8;

function foo() {
  let arr = [3.3, 4.5];
  __native_AssertEscapeAnalysisElided(arr);

  arr[offset] = 3.35;

  // Opaque call that will need a lazy frame state, which will capture {arr},
  // which will force resolving its map.
  bar();
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
