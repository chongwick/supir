function f() {
  this.x=0;
}

function g(a) {
  "use strict";
  var o = new f();
  if (a) {
    o.x = 5;
  } else {
    o.x = 7;
  }

  return o.x;
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
assertEquals(5, g(true));
assertEquals(7, g(false));
__native_OptimizeFunctionOnNextCall(g);
assertEquals(5, g(true));
assertEquals(7, g(false));
assertEquals(7, g());
