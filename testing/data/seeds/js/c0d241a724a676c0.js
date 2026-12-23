function f() {
  return arguments;
}

function g(a) {
  "use strict";
  var o = f(1,2);
  if (a) {
    o[0] = 5;
  } else {
    o[0] = 7;
  }

  return o[0];
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
assertEquals(7, g());
assertEquals(7, g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals(5, g(true));
assertEquals(7, g(false));
assertEquals(7, g());
