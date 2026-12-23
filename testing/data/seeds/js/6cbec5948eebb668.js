function mul_masked(x, e) {
  let xh = x >> 14, l = e & 0x3fff;
  return (xh * l) & 0xff;
}
__native_PrepareFunctionForOptimization(mul_masked);
mul_masked(268435455, 12345);
mul_masked(1000, 2000);
__native_OptimizeFunctionOnNextCall(mul_masked);
assertEquals(0, mul_masked(-268435455, 0));
assertOptimized(mul_masked);

// The product feeds a truncatable add.
function mul_through_add(x, e, y, f) {
  let xh = x >> 14, l = e & 0x3fff;
  let yh = y >> 14, m = f & 0x3fff;
  return (xh * l + yh * m) & 0xff;
}
__native_PrepareFunctionForOptimization(mul_through_add);
mul_through_add(268435455, 12345, 268435455, 12345);
mul_through_add(1000, 2000, 3000, 4000);
__native_OptimizeFunctionOnNextCall(mul_through_add);
assertEquals(199, mul_through_add(-268435455, 0, 268435455, 12345));
assertOptimized(mul_through_add);

// The product feeds a truncatable subtract.
function mul_through_sub(x, e, y, f) {
  let xh = x >> 14, l = e & 0x3fff;
  let yh = y >> 14, m = f & 0x3fff;
  return (yh * m - xh * l) & 0xff;
}
__native_PrepareFunctionForOptimization(mul_through_sub);
mul_through_sub(268435455, 12345, 268435455, 12345);
mul_through_sub(1000, 2000, 3000, 4000);
__native_OptimizeFunctionOnNextCall(mul_through_sub);
assertEquals(199, mul_through_sub(-268435455, 0, 268435455, 12345));
assertOptimized(mul_through_sub);

// The fold fires inside a loop.
function mul_in_loop(n, x, e) {
  let acc = 0;
  for (let i = 0; i < n; i++) {
    let xh = x >> 14, l = e & 0x3fff;
    acc = (acc + xh * l) & 0x3fffffff;
  }
  return acc;
}
__native_PrepareFunctionForOptimization(mul_in_loop);
mul_in_loop(5, 268435455, 12345);
mul_in_loop(5, 1000, 2000);
__native_OptimizeFunctionOnNextCall(mul_in_loop);
assertEquals(0, mul_in_loop(5, -268435455, 0));
assertOptimized(mul_in_loop);

// The product is observed as a value (not truncated), so the minus-zero check
// must be kept: -0 stays -0 and +0 stays +0.
function mul_observed(x, e) {
  let xh = x >> 14, l = e & 0x3fff;
  return 1 / (xh * l);
}
__native_PrepareFunctionForOptimization(mul_observed);
mul_observed(268435455, 12345);
mul_observed(1000, 2000);
__native_OptimizeFunctionOnNextCall(mul_observed);
assertEquals(-Infinity, mul_observed(-268435455, 0));
assertEquals(Infinity, mul_observed(268435455, 0));

// Identity bitwise ops keep Int32MultiplyWithOverflow truncatable when the
// product fits in the safe-integer range.
(function testIdentityBitwiseOps() {
  const fns = [
    function mul_or0(x, y) { return ((x & 0x3ffff) * (y & 0x3ffff)) | 0; },
    function mul_xor0(x, y) { return ((x & 0x3ffff) * (y & 0x3ffff)) ^ 0; },
    function mul_shl0(x, y) { return ((x & 0x3ffff) * (y & 0x3ffff)) << 0; },
    function mul_shr0(x, y) { return ((x & 0x3ffff) * (y & 0x3ffff)) >> 0; },
    function mul_andm1(x, y) { return ((x & 0x3ffff) * (y & 0x3ffff)) & -1; },
  ];
  const expected = (0x3ffff * 0x3ffff) | 0;
  for (const fn of fns) {
    __native_PrepareFunctionForOptimization(fn);
    fn(3, 5);
    fn(100, 200);
    __native_OptimizeFunctionOnNextCall(fn);
    assertEquals(expected, fn(0x3ffff, 0x3ffff));
    assertOptimized(fn);
  }

  function mul_or0_beyond_safe_int(x, y) {
    return ((x & 0x0fffffff) * (y & 0x0fffffff)) | 0;
  }
  __native_PrepareFunctionForOptimization(mul_or0_beyond_safe_int);
  mul_or0_beyond_safe_int(1234, 5678);
  mul_or0_beyond_safe_int(4321, 8765);
  __native_OptimizeFunctionOnNextCall(mul_or0_beyond_safe_int);
  assertEquals((0x0fffffff * 0x0fffffff) | 0,
               mul_or0_beyond_safe_int(0x0fffffff, 0x0fffffff));
})();
