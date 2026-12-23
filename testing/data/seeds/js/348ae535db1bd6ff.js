function f(str) {
  var s = "We turn {" + str + "} into a ConsString now";
  return s.length;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(33, f('a'));
assertEquals(33, f("b"));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(33, f("c"));

function g(str) {
  var s = "We also try to materalize {" + str + "} when deopting";
  __native_DeoptimizeNow();
  return s.length;
};
__native_PrepareFunctionForOptimization(g);
assertEquals(43, g('a'));
assertEquals(43, g("b"));
__native_OptimizeFunctionOnNextCall(g);
assertEquals(43, g("c"));
