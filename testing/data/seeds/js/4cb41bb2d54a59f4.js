function f(h) {
  "use strict";
  h(arguments);
  return arguments.length;
}

function g(h) {
  return f(h,1,2,3);
}

function h(x) {
  assertEquals("[object Arguments]", ""+x)
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
__native_PrepareFunctionForOptimization(h);
assertEquals(4, g(h));
assertEquals(4, g(h));
__native_OptimizeFunctionOnNextCall(g);
assertEquals(4, g(h));
