function f(x, y, z) {
  return x + y + z;
}
__native_NeverOptimizeFunction(f);

function f_forward_args() {
  return f.apply(null, arguments);
}

__native_PrepareFunctionForOptimization(f_forward_args);
assertEquals(24, f_forward_args(12, 5, 7));
assertEquals(24, f_forward_args(12, 5, 7, 19));
__native_OptimizeFunctionOnNextCall(f_forward_args);
assertEquals(24, f_forward_args(12, 5, 7));
assertEquals(24, f_forward_args(12, 5, 7, 19));
assertOptimized(f_forward_args);
