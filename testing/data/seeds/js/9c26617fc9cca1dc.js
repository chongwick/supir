let keep_going = 10000000;  // A counter to avoid test hangs on failure.
let i;  // The loop counter for the test function.

function f() {
  let sum = i;
  while (--i > 0 && !__native_CurrentFrameIsTurbofan() && --keep_going) {
    // This loop should trigger OSR.
    sum += i;
  }
  return sum;
}

function g() {
  assertTrue(__native_IsMaglevEnabled());
  assertTrue(__native_IsTurbofanEnabled());

  while (!__native_ActiveTierIsMaglev(f) && --keep_going) {
    i = 5.2;
    f();
  }

  i = 66666666666;
  f();
  assertTrue(keep_going > 0);
}
__native_NeverOptimizeFunction(g);

g();
