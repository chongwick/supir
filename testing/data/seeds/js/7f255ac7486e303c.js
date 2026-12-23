function f(x, y, z) {
  return x + y + z;
}
__native_NeverOptimizeFunction(f);
let arr = [17, 13, 5, 23];

function f_apply(arr) {
  return f.apply(null, arr);
}

__native_PrepareFunctionForOptimization(f_apply);
assertEquals(35, f_apply(arr));
__native_OptimizeFunctionOnNextCall(f_apply);
assertEquals(35, f_apply(arr));
assertOptimized(f_apply);
