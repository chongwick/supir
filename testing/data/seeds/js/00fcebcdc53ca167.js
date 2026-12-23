function f(a) {
  this.x=a;
  this.y=1;
}

function g() {
  "use strict";
  var o = new f(2);
  while (o.y < 4) {
      o.x = 5;
      o.y = 5;
  }
  return o.x;
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
assertEquals(5, g());
assertEquals(5, g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals(5, g());
