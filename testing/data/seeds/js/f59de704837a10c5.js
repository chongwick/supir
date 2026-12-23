function f(x) {
  switch (x) {
    case 1:
      return 1.4;
    case 2:
      return 1.5;
    case 3:
      return {};
    default:
      gc();
  }
}

function g(x) {
  return [1.1, 1.2, 1.3, f(x)];
}

// Step 1: Optimize g() to contain a PACKED_DOUBLE_ELEMENTS boilerplate.
;
__native_PrepareFunctionForOptimization(g);
assertEquals([1.1, 1.2, 1.3, 1.4], g(1));
assertEquals([1.1, 1.2, 1.3, 1.5], g(2));
__native_OptimizeFunctionOnNextCall(g);

// Step 2: Deoptimize g() and transition to PACKED_ELEMENTS boilerplate.
assertEquals([1.1, 1.2, 1.3, {}], g(3));

// Step 3: Cause a GC while broken clone of boilerplate is on the heap,
// hence causing heap verification to catch it.
assertEquals([1.1, 1.2, 1.3, undefined], g(4));
