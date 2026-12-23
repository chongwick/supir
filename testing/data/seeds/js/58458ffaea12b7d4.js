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

assertTrue(topFrameIsInterpreted(status));
assertFalse(topFrameIsBaseline(status));
assertFalse(topFrameIsMaglevved(status));
assertFalse(topFrameIsTurboFanned(status));

__native_PrepareFunctionForOptimization(topLevel);

let gotMaglevved = false;
for (let i = 0; i < 3; ++i) {
  if (i == 1) {
    __native_OptimizeOsr();
  }
  // We cannot use isMaglevved(topLevel) because the OSRed code is not
  // installed in the function.
  const status = __native_GetOptimizationStatus(topLevel);
  if (topFrameIsMaglevved(status)) {
    // This will deopt but it's fine, the test is over.
    gotMaglevved = true;
    break;
  }
}
assertTrue(gotMaglevved);
