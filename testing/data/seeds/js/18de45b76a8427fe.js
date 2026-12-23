function f(a) {
  "use strict";
  return arguments.length;
}

function g() {
  return f(1,2,3);
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
assertEquals(3, g());
assertEquals(3, g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals(3, g());
