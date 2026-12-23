(function testDeoptLocal() {
  "use strict";
  function constructor1(a) {
    return arguments;
  }
  function func(a) {
    var o1 = constructor1(1,2,3);
    if (a) { __native_DeoptimizeNow(); }
    assertEquals(1, o1[0]);
    assertEquals(2, o1[1]);
    assertEquals(3, o1[2]);
  }
  __native_PrepareFunctionForOptimization(func);
  func(false);
  func(false);
  __native_OptimizeFunctionOnNextCall(func);
  func(true);
})();
