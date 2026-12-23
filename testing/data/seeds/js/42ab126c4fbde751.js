var a = new Int32Array(2);

function foo(base) {
  a[base - 91] = 1;
};
__native_PrepareFunctionForOptimization(foo);
foo("");
foo("");
__native_OptimizeFunctionOnNextCall(foo);
foo(NaN);
assertEquals(0, a[0]);
