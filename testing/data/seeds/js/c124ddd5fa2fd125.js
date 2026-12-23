function atan2(y, x) {
  return Math.atan2(y, x);
}

__native_PrepareFunctionForOptimization(atan2);
assertEquals(Math.PI/4, atan2(1, 1));
__native_OptimizeFunctionOnNextCall(atan2);
assertEquals(Math.PI/4, atan2(1, 1));
assertOptimized(atan2);

let o = { valueOf: function() { __native_DeoptimizeFunction(atan2); return -1 } };

assertEquals(-Math.PI / 4, atan2(o, 1));
assertUnoptimized(atan2);
assertEquals(-Math.PI / 4, atan2(o, 1));
