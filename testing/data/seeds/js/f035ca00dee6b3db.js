function f(x, y, z) {
  return x + y + z;
}
__native_NeverOptimizeFunction(f);
let arr = [17, 13, 5, 23];

function f_spread(arr) {
  return f(...arr);
}

__native_PrepareFunctionForOptimization(f_spread);
assertEquals(35, f_spread(arr));
__native_OptimizeFunctionOnNextCall(f_spread);
assertEquals(35, f_spread(arr));
assertOptimized(f_spread);

let small_arr = [3, 5];
assertEquals(NaN, f_spread(small_arr));
assertOptimized(f_spread);
