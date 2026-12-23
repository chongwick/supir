function f(a) {
  "use strict";
  return arguments.length;
}

function g() {
  "use strict";
  return arguments[f(1,2)];
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
assertEquals(6, g(4,5,6));
assertEquals(6, g(4,5,6));
__native_OptimizeFunctionOnNextCall(g);
assertEquals(6, g(4,5,6));
