function f(a) {
  "use strict";
  return arguments.length;
}

function h() {
  "use strict";
  return arguments;
}

function g() {
  return "" + f(1,2,3) + " " + h(4,5,6);
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
__native_PrepareFunctionForOptimization(h);
assertEquals("3 [object Arguments]", g());
assertEquals("3 [object Arguments]", g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals("3 [object Arguments]", g());
