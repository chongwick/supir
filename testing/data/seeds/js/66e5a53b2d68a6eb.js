function cmp_int32(which, a, b) {
  if (which == 0) { return a > b; }
  if (which == 1) { return a >= b; }
  if (which == 2) { return a < b; }
  if (which == 3) { return a <= b; }
}

__native_PrepareFunctionForOptimization(cmp_int32);
// >
assertEquals(false, cmp_int32(0, 10, 20));
assertEquals(true, cmp_int32(0, 20, 10));
assertEquals(false, cmp_int32(0, 15, 15));
// >=
assertEquals(false, cmp_int32(1, 10, 20));
assertEquals(true, cmp_int32(1, 20, 10));
assertEquals(true, cmp_int32(1, 15, 15));
// <
assertEquals(true, cmp_int32(2, 10, 20));
assertEquals(false, cmp_int32(2, 20, 10));
assertEquals(false, cmp_int32(2, 15, 15));
// <=
assertEquals(true, cmp_int32(3, 10, 20));
assertEquals(false, cmp_int32(3, 20, 10));
assertEquals(true, cmp_int32(3, 15, 15));

__native_OptimizeFunctionOnNextCall(cmp_int32);
// >
assertEquals(false, cmp_int32(0, 10, 20));
assertEquals(true, cmp_int32(0, 20, 10));
assertEquals(false, cmp_int32(0, 15, 15));
// >=
assertEquals(false, cmp_int32(1, 10, 20));
assertEquals(true, cmp_int32(1, 20, 10));
assertEquals(true, cmp_int32(1, 15, 15));
// <
assertEquals(true, cmp_int32(2, 10, 20));
assertEquals(false, cmp_int32(2, 20, 10));
assertEquals(false, cmp_int32(2, 15, 15));
// <=
assertEquals(true, cmp_int32(3, 10, 20));
assertEquals(false, cmp_int32(3, 20, 10));
assertEquals(true, cmp_int32(3, 15, 15));
assertOptimized(cmp_int32);

// Number equality should deopt when passed an Oddball (because undefined's
// value is NaN, which leads to undefined != undefined without the deopt).
function equal_num(a, b) { return a == b; }

__native_PrepareFunctionForOptimization(equal_num);
assertEquals(true, equal_num(.5, .5));
__native_OptimizeFunctionOnNextCall(equal_num);
assertEquals(true, equal_num(.5, .5));
assertOptimized(equal_num);
assertEquals(true, equal_num(undefined, undefined));
assertUnoptimized(equal_num);
