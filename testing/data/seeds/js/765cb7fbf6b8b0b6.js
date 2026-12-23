var f1 = (function() {
  "use asm";
  function g() { throw 0; }
  function f() { return g(); }
  return f;
})();
__native_PrepareFunctionForOptimization(f1);
assertThrows("f1()");
__native_OptimizeFunctionOnNextCall(f1);
assertThrows("f1()");

var f2 = (function() {
  "use asm";
  function g() { for (;;); }
  function f(a) { return a || g(); }
  return f;
})();
__native_PrepareFunctionForOptimization(f2);
assertTrue(f2(true));
__native_OptimizeFunctionOnNextCall(f2);
assertTrue(f2(true));
