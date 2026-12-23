function test() {
  var spread = function(value) { return { ...value }; }
  try {
    assertEquals({}, spread());
  } catch (e) {}
};

__native_PrepareFunctionForOptimization(test);
test();
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
