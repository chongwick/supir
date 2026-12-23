function f(a) {
  let heap_number = 2000000000;
  let phi = a ? 42 : heap_number;
  let float64_use = phi + 1.5;
  let truncated_int32_use = phi ^ 25;
}

__native_PrepareFunctionForOptimization(f);
f(0);
__native_OptimizeMaglevOnNextCall(f);
f(1);
