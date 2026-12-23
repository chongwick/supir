function pow(y, x) {
  return Math.pow(y, x);
}

__native_PrepareFunctionForOptimization(pow);
assertEquals(8, pow(2, 3));
__native_OptimizeFunctionOnNextCall(pow);
assertEquals(8, pow(2, 3));
assertOptimized(pow);

let o = { valueOf: function() { __native_DeoptimizeFunction(pow); return 4 } };

assertEquals(16, pow(o, 2));
assertUnoptimized(pow);
assertEquals(16, pow(o, 2));
