var a = "a".repeat(__native_StringMaxLength());

(function() {
  function foo(a) {
    try {
      return "longer than ConsString:kMinLength" + a + "0123456789012";
    } catch (e) {
      return e;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  foo("a");
  foo("a");
  // Optimize with string length protector check.
  __native_OptimizeFunctionOnNextCall(foo);
  foo("a");
  assertInstanceof(foo(a), RangeError);
  // Optimize without string length protector check.
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  foo("a");
  assertInstanceof(foo(a), RangeError);
})();
