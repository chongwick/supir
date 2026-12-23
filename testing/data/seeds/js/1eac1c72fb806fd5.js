function f() {
  return "".indexOf("", 2);
}

__native_PrepareFunctionForOptimization(f)
assertEquals(f(), 0);
assertEquals(f(), 0);
__native_OptimizeFunctionOnNextCall(f)
assertEquals(f(), 0);
assertEquals(f(), 0);

function g() {
  return "".indexOf("", 2);
}
for (let i = 0; i < 191; i++) {
  // Expect a natural optimization here due to low interrupt budget.
  assertEquals(g(), 0);
}
