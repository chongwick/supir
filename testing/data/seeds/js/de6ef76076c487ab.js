function g(b) {
  if (b) { will_throw(); }
}
__native_NeverOptimizeFunction(g);

function f(a, b1, b2, b3) {
  let s = a;
  try {
    g(b1);
    s += 3;
    for (let i = 0; i < 9; i++) {
      g(b2);
      s += 10;
    }
    g(b3);
  } catch(e) {
    return s + 136;
  }
  return s + 585;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(141, f(5, true, false, false));
assertEquals(144, f(5, false, true, false,));
assertEquals(234, f(5, false, false, true));
assertEquals(683, f(5, false, false, false));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(141, f(5, true, false, false));
assertEquals(144, f(5, false, true, false,));
assertEquals(234, f(5, false, false, true));
assertEquals(683, f(5, false, false, false));
assertOptimized(f);
