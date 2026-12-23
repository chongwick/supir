function o1() { }
__native_PrepareFunctionForOptimization(o1);
o1(); o1();
__native_OptimizeFunctionOnNextCall(o1);
o1();
assertOptimized(o1);

// Test the %NeverOptimizeFunction runtime call.
function u1(i) { return i+1 }
function u2(i) { return i+1 }
__native_NeverOptimizeFunction(u1);
for (let i = 0; i < 1000; ++i) {
  u1();
  u2();
}
__native_FinalizeOptimization();
assertUnoptimized(u1);
assertOptimized(u2);
