function round(x, y) {
  let prev_v = y + 14.556;
  let rounded_x = Math.round(x);
  return prev_v + rounded_x;
}

__native_PrepareFunctionForOptimization(round);
assertEquals(23.116, round(3.25569, 5.56));
__native_OptimizeFunctionOnNextCall(round);
assertEquals(23.116, round(3.25569, 5.56));
assertOptimized(round);

let o = { valueOf: function() { __native_DeoptimizeFunction(round); return 4.55 } };

assertEquals(25.116, round(o, 5.56));
assertUnoptimized(round);
assertEquals(25.116, round(o, 5.56));
