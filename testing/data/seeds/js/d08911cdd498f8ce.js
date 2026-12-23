function f(a) {
  let phi = a ? 0.5 : 1.5;
  let truncated_int32_use = phi ^ 2;
  let float64_use = phi + 2.5;
}

__native_PrepareFunctionForOptimization(f);
f(1);
__native_OptimizeMaglevOnNextCall(f);
f(1);
