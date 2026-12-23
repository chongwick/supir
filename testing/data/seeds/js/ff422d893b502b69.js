function bar() {}
__native_NeverOptimizeFunction(bar);

function foo(i) {
  // First load checks for HeapNumber map, allowing through Smis.
  i['oh'];
  // Cause side-effects to clear known maps of i.
  bar(i);
  // Second load should not crash for Smis.
  i['no'];
}

__native_PrepareFunctionForOptimization(foo);
// Give the two loads polymorphic feedback in HeapNumber and {some object}.
foo({});
foo(1);
__native_OptimizeMaglevOnNextCall(foo);
// Pass a Smi to loads with a HeapNumber map-check.
foo(2);
