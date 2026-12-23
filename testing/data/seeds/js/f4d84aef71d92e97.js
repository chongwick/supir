function make_array_size(size) {
  let a = Array(size);
  assertTrue(__native_HasSmiOrObjectElements(a));
  assertTrue(__native_HasHoleyElements(a));
  assertEquals(size, a.length);
  return a;
}

__native_PrepareFunctionForOptimization(make_array_size);
assertEquals([,,,,], make_array_size(4));
__native_OptimizeFunctionOnNextCall(make_array_size);
assertEquals([,,,,], make_array_size(4));
assertOptimized(make_array_size);
