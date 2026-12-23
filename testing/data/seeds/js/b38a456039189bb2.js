function poly_store(o, v) {
  o[0] = v;
}
__native_PrepareFunctionForOptimization(poly_store);

// PACKED_SMI_ELEMENTS
let o1 = [1, 2, 3];

// PACKED_DOUBLE_ELEMENTs
let o2 = [0.5, 2, 3];

poly_store(o2, 5);
poly_store(o1, 5);

__native_OptimizeFunctionOnNextCall(poly_store);

poly_store(o1, 5);

assertOptimized(poly_store);

// Pass a smi as a receiver - this should not crash.
poly_store(3, 3);

assertUnoptimized(poly_store);
