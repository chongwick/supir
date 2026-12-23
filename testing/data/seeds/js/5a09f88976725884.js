let hn3 = __native_AllocateHeapNumberWithValue(3);

function foo(str) {
  return str.indexOf("b", hn3);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(4, foo("...abc"));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(4, foo("...abc"));
