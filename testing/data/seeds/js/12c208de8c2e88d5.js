function h(a, b) {
  var r = a + b;
  function X() {
    return 42;
  }
  return r + X();
};
__native_PrepareFunctionForOptimization(h);
for (var i = 0; i < 5; i++) h(1, 2);

__native_OptimizeFunctionOnNextCall(h);

assertEquals(45, h(1, 2));
assertEquals("foo742", h("foo", 7));
