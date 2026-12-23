var a = new Array(2);
a[0] = 1;
assertTrue(__native_HasSmiElements(a));
assertTrue(__native_HasHoleyElements(a));

function hole(i) {
  return a[i] << 0;
};
__native_PrepareFunctionForOptimization(hole);
assertEquals(1, hole(0));
assertEquals(1, hole(0));
__native_OptimizeFunctionOnNextCall(hole);
assertEquals(0, hole(1));
