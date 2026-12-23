let a = [1, 2, 3, 4];
let b = [5, 6, 7, 8];

function make_fast_arr(a, b) {
  let s = [0, 0, 0, 0];
  for (let i = 0; i < 4; i++) {
    s[i] = a[i] + b[i];
  }
  return s;
}

__native_PrepareFunctionForOptimization(make_fast_arr);
assertEquals([6, 8, 10, 12], make_fast_arr(a, b));
__native_OptimizeFunctionOnNextCall(make_fast_arr);
assertEquals([6, 8, 10, 12], make_fast_arr(a, b));
assertOptimized(make_fast_arr);
