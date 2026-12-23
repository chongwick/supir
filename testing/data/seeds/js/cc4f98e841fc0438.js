function test(x) {
  var v = Math.round(x) - x;
  assertEquals(0.5, v);
}

__native_PrepareFunctionForOptimization(test);
for (var i = 0; i < 5; ++i) test(0.5);
__native_OptimizeFunctionOnNextCall(test);
test(0.5);
