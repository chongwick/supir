function foo(iterable) {
  let sum = 0;
  for (var i of iterable) {
    sum += i;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(foo);

let smiArray = [1, 2, 3]; // PACKED_SMI_ELEMENTS
let doubleArray = [1.5, 2.5, 3.5]; // PACKED_DOUBLE_ELEMENTS

// Warmup with both to trigger polymorphic feedback (size 2)
foo(smiArray);
foo(doubleArray);
foo(smiArray);
foo(doubleArray);

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(6, foo(smiArray));

assertMaglevved(foo);

// Run double array. It should NOT deoptimize now because we
// support polymorphic feedback!
assertEquals(7.5, foo(doubleArray));
assertMaglevved(foo);
