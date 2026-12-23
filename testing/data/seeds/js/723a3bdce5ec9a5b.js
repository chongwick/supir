function f(a) {
  "use strict";
  return arguments;
}

function g() {
  "use strict";
  var x = f(1,2,3);
  while (x.length < 4) {
      x = f(4,5,6,7,8);
  }
  return x.length;
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
assertEquals(5, g());
assertEquals(5, g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals(5, g());
