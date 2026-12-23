const H0 = __native_AllocateHeapNumberWithValue(-1.0);
const H1 = __native_AllocateHeapNumberWithValue(0x20a0a0a1);

function foo(c) {
  let phi1 = c ? H0 : H1;
  phi1 | 0;
  let phi2 = c ? phi1 : "abc";
  return !!phi2;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(true, foo(true));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(true, foo(true));

assertEquals(true, foo(false));
