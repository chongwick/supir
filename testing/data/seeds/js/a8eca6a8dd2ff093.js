function f() {
  var x = {};
  x.a = "a";
  x.b = "b";
  assertEquals("a", x.a);
  assertEquals("b", x.b);
}
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
