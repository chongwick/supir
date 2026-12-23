let keep_going = 100000;

function isMaglevOrTurbofan(func) {
  let opt_status = __native_GetOptimizationStatus(func);
  return (opt_status & (V8OptimizationStatus.kTopmostFrameIsMaglev |
                        V8OptimizationStatus.kTopmostFrameIsTurboFanned)) !== 0;
}

// Test 1: Function f has no OSR code installed on its loop.
// With --osr-from-maglev=2 (default), Maglev should not emit OSR checks,
// so f() should not OSR to TurboFan.
function f() {
  let sum = 0;
  for (let i = 0; i < 100; i++) {
    sum += i;
  }
  return sum;
}

function testNoOsr() {
  assertTrue(__native_IsMaglevEnabled());
  assertTrue(__native_IsTurbofanEnabled());

  while (!__native_ActiveTierIsMaglev(f) && --keep_going) {
    f();
    __native_FinalizeOptimization();
  }
  assertTrue(keep_going > 0);

  assertEquals(4950, f());
  assertFalse(__native_CurrentFrameIsTurbofan());
}
__native_NeverOptimizeFunction(testNoOsr);
testNoOsr();

// Test 2: Function g triggers %OptimizeOsr() so OSR code is installed.
// With --osr-from-maglev=2 (default) and --no-concurrent-osr, %OptimizeOsr() compiles
// synchronously, installing OSR code.
function g() {
  for (let i = 0; i < 20; i++) {
    if (i == 5) {
      __native_OptimizeOsr();
    }
    if (i > 10) {
      if (isMaglevOrTurbofan(g)) {
        return true;
      }
    }
  }
  return false;
}

g();
__native_PrepareFunctionForOptimization(g);
assertTrue(g());
