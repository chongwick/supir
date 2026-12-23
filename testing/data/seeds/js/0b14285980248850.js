function f() {
  // By allocating an array and storing into it, we delay the constant folding
  // of `arr[0] * arr[1]` to the backend. The corresponding
  // OverflowCheckedBinopOp should thus reach Turboshaft's
  // MachineOptimizationReducer with 2 constant inputs, leading to a reduction
  // that replaces it with a Tuple.
  let arr = [0, 0];
  arr[0] = 42
  arr[1] = 27;
  return arr[0] * arr[1];
}

__native_PrepareFunctionForOptimization(f);
print(f());
__native_OptimizeFunctionOnNextCall(f);
print(f());
