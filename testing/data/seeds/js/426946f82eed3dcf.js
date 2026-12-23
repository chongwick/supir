function min0() {
  return Math.min();
}
__native_PrepareFunctionForOptimization(min0);

min0();

__native_OptimizeMaglevOnNextCall(min0);
assertEquals(Infinity, min0());

function min1(a) {
  return Math.min(a);
}
__native_PrepareFunctionForOptimization(min1);

function foo1() {
  // a is an Int32 constant.
  return min1(-8);
}
__native_PrepareFunctionForOptimization(foo1);

foo1();

__native_OptimizeMaglevOnNextCall(foo1);
assertEquals(-8, foo1());

function min2(a, b) {
  return Math.min(a, b);
}
__native_PrepareFunctionForOptimization(min2);

function foo2() {
  // a and b are Int32 constants.
  return min2(0, 1);
}
__native_PrepareFunctionForOptimization(foo2);

foo2();

__native_OptimizeMaglevOnNextCall(foo2);
assertEquals(0, foo2());

function min3(a, b, c) {
  return Math.min(a, b, c);
}
__native_PrepareFunctionForOptimization(min3);

function foo3() {
  // a, b and c are Int32 constants.
  return min3(0, 1, -5);
}
__native_PrepareFunctionForOptimization(foo3);

foo3();

__native_OptimizeMaglevOnNextCall(foo3);
assertEquals(-5, foo3());
