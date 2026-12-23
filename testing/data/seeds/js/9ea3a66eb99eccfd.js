function square(x) {
  x = x | 0;
  return x * x;
}

__native_PrepareFunctionForOptimization(square);
assertEquals(9, square(3));
assertEquals(9, square(-3));
__native_OptimizeFunctionOnNextCall(square);
assertTrue(Object.is(0, square(0)));
assertTrue(Object.is(0, square(-0)));
assertEquals(1, square(-1));
assertEquals(2147395600, square(46340));
assertEquals(2147395600, square(-46340));
// Overflow cases must still deopt and return the exact HeapNumber.
assertEquals(2147488281, square(46341));

function squareNegOverflow(x) {
  x = x | 0;
  return x * x;
}

__native_PrepareFunctionForOptimization(squareNegOverflow);
assertEquals(4, squareNegOverflow(2));
__native_OptimizeFunctionOnNextCall(squareNegOverflow);
assertEquals(2147488281, squareNegOverflow(-46341));

function squareMinIntOverflow(x) {
  x = x | 0;
  return x * x;
}

__native_PrepareFunctionForOptimization(squareMinIntOverflow);
assertEquals(4, squareMinIntOverflow(2));
__native_OptimizeFunctionOnNextCall(squareMinIntOverflow);
assertEquals(4611686018427387904, squareMinIntOverflow(-2147483648));

// Also exercise the non-squaring path (including -0 deopt) and verify squaring
// does not clobber a still-live operand.
function squareKeepOperand(x, y, return_prod) {
  x = x | 0;
  y = y | 0;
  let sq = x * x;
  let prod = x * y;
  return return_prod ? prod : sq + prod;
}

__native_PrepareFunctionForOptimization(squareKeepOperand);
assertEquals(15, squareKeepOperand(3, 2, false));
assertEquals(6, squareKeepOperand(3, 2, true));
__native_OptimizeFunctionOnNextCall(squareKeepOperand);
assertEquals(15, squareKeepOperand(3, 2, false));
assertTrue(Object.is(-0, squareKeepOperand(0, -1, true)));
