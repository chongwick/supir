const arr = [1.5, , 2.5];

function foo(cond) {
  // HoleyFloat64 Phi stored via UnsafeNumberOrOddballToHoleyFloat64; phi
  // untagging should bypass the untagging instead of boxing and unboxing.
  let p = cond ? undefined : 2.5;
  arr[0] = p;
  return 1;
}

__native_PrepareFunctionForOptimization(foo);
foo(true);
foo(false);

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(1, foo(false));
assertEquals(2.5, arr[0]);
assertEquals(1, foo(true));
assertEquals(undefined, arr[0]);
