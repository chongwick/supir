(function TestMaterializeArray() {
  function f() {
    var a = [1,2,3];
    __native__DeoptimizeNow();
    return a.length;
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals(3, f());
  assertEquals(3, f());
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(3, f());
})();

(function TestMaterializeFunction() {
  function g() {
    function fun(a, b) {}
    __native__DeoptimizeNow();
    return fun.length;
  }
  __native_PrepareFunctionForOptimization(g);
  assertEquals(2, g());
  assertEquals(2, g());
  __native_OptimizeFunctionOnNextCall(g);
  assertEquals(2, g());
})();
