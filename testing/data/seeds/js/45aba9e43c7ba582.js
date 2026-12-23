function math_float(x, y) {
  let a = x * y;
  let b = a + 152.56;
  let c = b / x;
  let e = c - Math.round(y);
  let f = e % 5.56;
  let g = f ** x;
  let h = -g;
  return h;
}

__native_PrepareFunctionForOptimization(math_float);
math_float(4.21, 3.56);
let expected = math_float(4.21, 3.56);
__native_OptimizeFunctionOnNextCall(math_float);
assertEquals(expected, math_float(4.21, 3.56));
assertOptimized(math_float);
