const topLevel = __native_GetFunctionForCurrentFrame();
let status = __native_GetOptimizationStatus(topLevel);
assertTrue(topFrameIsInterpreted(status));
assertFalse(topFrameIsBaseline(status));
assertFalse(topFrameIsMaglevved(status));
assertFalse(topFrameIsTurboFanned(status));

// Need a back edge for OSR to happen:
for (let i = 0; i < 1; ++i) {
  if (i == 0) {
    __native_BaselineOsr();
  }
}

status = __native_GetOptimizationStatus(topLevel);
assertFalse(topFrameIsInterpreted(status));
assertTrue(topFrameIsBaseline(status));
assertFalse(topFrameIsMaglevved(status));
assertFalse(topFrameIsTurboFanned(status));

__native_PrepareFunctionForOptimization(topLevel);

let gotMaglevved = false;
let gotTurbofanned = false;
for (let i = 0; ; ++i) {
  // Re-request OSR on subsequent iterations in case a deopt (e.g. from
  // transitioning the `gotMaglevved` script context cell) invalidates the
  // compiled OSR code; %PrepareFunctionForOptimization disables heuristic OSR.
  if (i >= 1) {
    __native_OptimizeOsr();
  }

  status = __native_GetOptimizationStatus(topLevel);
  const isMaglevved = topFrameIsMaglevved(status);
  const isTurbofanned = topFrameIsTurboFanned(status);
  // The test will opt, deopt and opt again. We assert below that we reach the
  // top tiers at some point.
  gotMaglevved = gotMaglevved || isMaglevved;
  gotTurbofanned = gotTurbofanned || isTurbofanned;
  if (gotTurbofanned) {
    // This will deopt but it's fine, the test is over.
    break;
  }
}

assertTrue(gotMaglevved);
assertTrue(gotTurbofanned);
