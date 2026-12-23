(function testDeoptLocal() {
  "use strict";
  function constructor1() {
    this.x=1;
    this.y=2;
    this.z=3;
  }
  function constructor2(x) {
    this.a=x;
    this.b=4;
  }
  function func() {
    var o1 = new constructor1();
    var o2 = new constructor2(o1);
    o1.x = o1;
    __native_DeoptimizeNow();
    assertEquals(o1, o1.x);
    assertEquals(2, o1.y);
    assertEquals(3, o1.z);
    assertEquals(o1, o2.a);
    assertEquals(4, o2.b);
  }
  __native_PrepareFunctionForOptimization(func);
  func();
  func();
  __native_OptimizeFunctionOnNextCall(func);
  func();
})();
