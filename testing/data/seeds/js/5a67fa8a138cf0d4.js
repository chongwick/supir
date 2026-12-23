function f() {
  "use strict";
  try {
    for (let i = 0; i < 10; i++) {}
  } catch (e) {
  }
};
__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();
