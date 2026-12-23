function f(a) {
  "use strict";
  if (arguments === a)
    return 1;
  return arguments.length;
}

function g(a) {
  return f(a,1,2,3);
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
assertEquals(4, g());
assertEquals(4, g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals(4, g());
