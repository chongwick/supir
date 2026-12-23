function f() {
  "use strict";
  return undefined(0, 0);
}
function g() {
  return f();
};
__native_PrepareFunctionForOptimization(g);
assertThrows(g, TypeError);
assertThrows(g, TypeError);
__native_OptimizeFunctionOnNextCall(g);
assertThrows(g, TypeError);
