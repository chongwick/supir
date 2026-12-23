let a = [1, 2, 3, 4];
let b = [5, 6, 7, 8];

function arr_oob_load(a, b) {
  let s = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 6; i++) {
    // This will load out of bounds in {a} and {b}, which is fine.
    s[i] = a[i] + b[i];
  }
  return s;
}

__native_PrepareFunctionForOptimization(arr_oob_load);
assertEquals([6, 8, 10, 12, NaN, NaN], arr_oob_load(a, b));
assertEquals([6, 8, 10, 12, NaN, NaN], arr_oob_load(a, b));
__native_OptimizeFunctionOnNextCall(arr_oob_load);
assertEquals([6, 8, 10, 12, NaN, NaN], arr_oob_load(a, b));
assertOptimized(arr_oob_load);
