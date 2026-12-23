const holey = [1.5, , 2.5];
const out = [1.5, , 2.5];

function foo(arr, i) {
  const res = Math.min(arr[i]);
  out[0] = res;
  return res;
}

__native_PrepareFunctionForOptimization(foo);
foo(holey, 0);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo(holey, 1));
assertTrue(0 in out);
assertEquals(NaN, out[0]);
