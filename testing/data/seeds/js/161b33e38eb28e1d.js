let keep_going = 1000000;
let i;

function f() {
  let sum = 0;
  while (--i > 0 && !__native_CurrentFrameIsTurbofan() && --keep_going) {
    sum += i;
  }
  return sum;
}

function g() {
  if (!__native_IsMaglevEnabled() || !__native_IsTurbofanEnabled()) return;

  while (!__native_ActiveTierIsMaglev(f) && --keep_going) {
    i = 5;
    f();
  }

  i = 10000;
  f();
  assertTrue(keep_going > 0);
}
__native_NeverOptimizeFunction(g);

g();
