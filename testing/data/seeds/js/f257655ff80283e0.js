function foo(flag, arr) {
  let obj = {};
  let z = 0;
  for (let i = 0; i < 2; i++) {
    let idx = (i > 5 ? "a" : i - 1 - z) | 0;
    if (flag) arr[idx] = 0;
    z = 0.5;
    flag = true;
  }
}
__native_PrepareFunctionForOptimization(foo);
foo(false, [1]);
__native_OptimizeFunctionOnNextCall(foo);
foo(false, [1]);
assertOptimized(foo);
