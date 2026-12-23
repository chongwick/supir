function isExecutingBaseline(func) {
  let opt_status = __native_GetOptimizationStatus(func);
  return (opt_status & V8OptimizationStatus.kTopmostFrameIsBaseline) !== 0;
}

function f() {
  for (var i = 0; i <= 20; i++) {
    if (i == 5) {
      __native_BaselineOsr();
    }
    if (i > 5) {
      assertTrue(isBaseline(f));
      assertTrue(isExecutingBaseline(f));
    }
  }
}

__native_NeverOptimizeFunction(f);
f();

var expectedStatus = V8OptimizationStatus.kTopmostFrameIsInterpreted;

function checkTopmostFrame(func) {
  let opt_status = __native_GetOptimizationStatus(func);
  assertTrue ((opt_status & expectedStatus) !== 0, "Expected flag " +
      expectedStatus + " to be set in optimization status");
}

function g() {
  for (var i = 0; i <= 20; i++) {
    checkTopmostFrame(g)
    if (i == 2) {
      __native_BaselineOsr();
      expectedStatus = V8OptimizationStatus.kTopmostFrameIsBaseline;
    }
    if (i == 5) {
      __native_OptimizeOsr();
      expectedStatus = V8OptimizationStatus.kTopmostFrameIsTurboFanned;
    }
  }
}

__native_PrepareFunctionForOptimization(g);
g();
