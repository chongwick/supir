function assertEquals(expected, found) {
  return found === expected;
};
__native_NeverOptimizeFunction(assertEquals);

function crash() {
  var a = 1;
  var b = -0;
  var c = 1.5;
  assertEquals(b, Math.max(b++, c++));
  assertEquals(c, Math.min(b++, c++));
  assertEquals(b, Math.max(b++, a++));
};
__native_PrepareFunctionForOptimization(crash);
crash();
crash();
__native_OptimizeFunctionOnNextCall(crash);
crash();
