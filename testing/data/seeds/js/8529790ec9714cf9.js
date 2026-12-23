function test() {
  function f4(a5) {
    a5[11]; // Polymorphic: HOLEY_ELEMENTS + FLOAT64ELEMENTS
  }
  __native_PrepareFunctionForOptimization(f4);
  f4(Int16Array); // Inlined here; Int16Array is just something which is not a TypedArray
  const v12 = new Float64Array(16);
  f4(v12);
}
__native_PrepareFunctionForOptimization(test);

test();
__native_OptimizeFunctionOnNextCall(test);
test();
