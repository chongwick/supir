(function ArgumentsObjectWithOtherArgumentsInFrame() {
  function g() {
    return g.arguments;
  }

  function f(x) {
    g();
    return arguments[0];
  };
  __native_PrepareFunctionForOptimization(f);
  f();
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
})();


(function ArgumentsObjectWithOtherArgumentsDeopt() {
  function g(y) {
    y.o2 = 2;
    return g.arguments;
  }

  function f(x) {
    var o1 = {o2: 1};
    var a = g(o1);
    o1.o2 = 3;
    return arguments[0] + a[0].o2;
  };
  __native_PrepareFunctionForOptimization(f);
  f(0);
  f(0);
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(3, f(0));
})();
