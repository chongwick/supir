(function testDeoptLocal() {
  "use strict";
  function constructor1(a) {
    return arguments;
  }
  function func() {
    var o1 = constructor1(1,2,3);
    var o2 = constructor1(4,o1);
    o1[0] = o1;
    __native_DeoptimizeNow();
    assertEquals(o1, o1[0]);
    assertEquals(2, o1[1]);
    assertEquals(3, o1[2]);
    assertEquals(4, o2[0]);
    assertEquals(o1, o2[1]);
  }
  __native_PrepareFunctionForOptimization(func);
  func();
  func();
  __native_OptimizeFunctionOnNextCall(func);
  func();
})();
