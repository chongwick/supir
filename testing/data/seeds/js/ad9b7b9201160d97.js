function max0() {
  return Math.max();
}
__native_PrepareFunctionForOptimization(max0);

max0();

__native_OptimizeMaglevOnNextCall(max0);
assertEquals(-Infinity, max0());

function max1(a) {
  return Math.max(a);
}
__native_PrepareFunctionForOptimization(max1);

function foo1() {
  // a is an Int32 constant.
  return max1(-8);
}
__native_PrepareFunctionForOptimization(foo1);

foo1();

__native_OptimizeMaglevOnNextCall(foo1);
assertEquals(-8, foo1());

function max2(a, b) {
  return Math.max(a, b);
}
__native_PrepareFunctionForOptimization(max2);

function foo2() {
  // a and b are Int32 constants.
  return max2(0, 1);
}
__native_PrepareFunctionForOptimization(foo2);

foo2();

__native_OptimizeMaglevOnNextCall(foo2);
assertEquals(1, foo2());

function max3(a, b, c) {
  return Math.max(a, b, c);
}
__native_PrepareFunctionForOptimization(max3);

function foo3() {
  // a, b and c are Int32 constants.
  return max3(0, 1, -5);
}
__native_PrepareFunctionForOptimization(foo3);

foo3();

__native_OptimizeMaglevOnNextCall(foo3);
assertEquals(1, foo3());
