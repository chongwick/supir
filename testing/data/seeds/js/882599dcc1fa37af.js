function make_array() {
  let a = Array();
  assertTrue(__native_HasSmiOrObjectElements(a));
  return a;
}

__native_PrepareFunctionForOptimization(make_array);
assertEquals([], make_array());
__native_OptimizeFunctionOnNextCall(make_array);
assertEquals([], make_array());
assertOptimized(make_array);
