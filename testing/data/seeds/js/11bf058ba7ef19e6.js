function f9(a10, a11) {
  let v12;
  if (a10) {
    v12 = 4294443007;
  } else {
    v12 = 3.5;
  }
  v12 | 0;
  v12 ?? 1337;
}
__native_PrepareFunctionForOptimization(f9);
f9();
__native_OptimizeFunctionOnNextCall(f9);
f9();
