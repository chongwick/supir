function max2(a, b) {
  return Math.max(a, b);
}
__native_PrepareFunctionForOptimization(max2);

function foo(arr) {
  // The parameters are not const, but known to be Int32.
  return max2(arr[0], arr[1]);
}
__native_PrepareFunctionForOptimization(foo);

let ta = new Int32Array(10);
ta[0] = 12;
ta[1] = 11;
foo(ta);

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(12, foo(ta));
