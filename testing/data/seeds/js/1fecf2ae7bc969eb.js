function mod_in_loop(a, n) {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += (i + a[0]) % 256;
    a[i % 8] = sum & 0xff;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(mod_in_loop);
const expected = mod_in_loop([1, 2, 3, 4, 5, 6, 7, 8], 40);
__native_OptimizeFunctionOnNextCall(mod_in_loop);
assertEquals(expected, mod_in_loop([1, 2, 3, 4, 5, 6, 7, 8], 40));

// Non-negative dividend, negative power-of-two divisor: reduces the same way
// since % follows the sign of the dividend.
function mod_neg_divisor(n) {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += i % -256;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(mod_neg_divisor);
const expected_neg_divisor = mod_neg_divisor(40);
__native_OptimizeFunctionOnNextCall(mod_neg_divisor);
assertEquals(expected_neg_divisor, mod_neg_divisor(40));

// Negative dividend must not be folded and must keep its sign, including -0.
function mod_neg(x) {
  return x % 8;
}
__native_PrepareFunctionForOptimization(mod_neg);
__native_OptimizeFunctionOnNextCall(mod_neg);
assertEquals(-3, mod_neg(-11));
assertEquals(3, mod_neg(11));
assertEquals(-0, mod_neg(-8));
assertEquals(-Infinity, 1 / mod_neg(-8));
