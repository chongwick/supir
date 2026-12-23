(function TestParameterLimit() {
  var src = '(function f(a,';
  for (var i = 0; i < 65525 - 2; i++) {
    src += 'b' + i + ',';
  }
  src += 'c) { return a + c })';
  var f = eval(src);
  __native_PrepareFunctionForOptimization(f);
  assertEquals(NaN, f(1));
  assertEquals(NaN, f(2));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(NaN, f(3));
})();
