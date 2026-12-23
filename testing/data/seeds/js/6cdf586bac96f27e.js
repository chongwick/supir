function g(x) {
  assertEquals(42.42, x);
}
__native_NeverOptimizeFunction(g);

function test_osr(x, y) {
  let s = 0;
  let loop_is_turbofan = false;
  for (let i = 0; i < 20; i++) {
    __native_OptimizeOsr();
    s += i;
    loop_is_turbofan = __native_CurrentFrameIsTurbofan();
  }

  // This multiplication will trigger a deopt (because it has no feedback).
  s *= x;

  // The loop should have been in Turbofan in its last few iterations.
  assertTrue(loop_is_turbofan);

  // We shouldn't be in Turbofan anymore
  assertFalse(__native_CurrentFrameIsTurbofan());
  assertFalse(__native_ActiveTierIsTurbofan(test_osr));

  // Keeping the parameters alive, just to make sure that everything works.
  g(y);

  return s;
}

__native_PrepareFunctionForOptimization(test_osr);
assertEquals(570, test_osr(3, 42.42));
