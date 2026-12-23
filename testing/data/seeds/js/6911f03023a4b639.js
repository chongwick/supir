(function(x) {
  (function(x) {
    var boom = (() => eval(x));
    __native_PrepareFunctionForOptimization(boom);
    assertEquals(23, boom());
    assertEquals(23, boom());
    __native_OptimizeFunctionOnNextCall(boom);
    assertEquals(23, boom());
    assertEquals("23", x);
  })("23");
  assertEquals("42", x);
})("42");

(function(x) {
  (function(x) {
    var boom = (() => (eval("var x = 66"), x));
    __native_PrepareFunctionForOptimization(boom);
    assertEquals(66, boom());
    assertEquals(66, boom());
    __native_OptimizeFunctionOnNextCall(boom);
    assertEquals(66, boom());
    assertEquals("23", x);
  })("23");
  assertEquals("42", x);
})("42");
