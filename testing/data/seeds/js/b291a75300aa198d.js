function umin(a, b) {
  a = a >>> 0;
  b = b >>> 0;
  return Math.min(a, b);
}

__native_PrepareFunctionForOptimization(umin);
umin(1, 1);
umin(2, 2);
__native_OptimizeFunctionOnNextCall(umin);
assertEquals(1, umin(1, 2));
assertEquals(1, umin(2, 1));
assertEquals(0, umin(0, 4294967295));
assertEquals(0, umin(4294967295, 0));
assertEquals(4294967294, umin(-1, -2));
assertEquals(1234, umin(-2, 1234));

function umax(a, b) {
  a = a >>> 0;
  b = b >>> 0;
  return Math.max(a, b);
}

__native_PrepareFunctionForOptimization(umax);
umax(1, 1);
umax(2, 2);
__native_OptimizeFunctionOnNextCall(umax);
assertEquals(2, umax(1, 2));
assertEquals(2, umax(2, 1));
assertEquals(4294967295, umax(0, 4294967295));
assertEquals(4294967295, umax(4294967295, 0));
assertEquals(4294967295, umax(-1, -2));
assertEquals(4294967294, umax(-2, 1234));
