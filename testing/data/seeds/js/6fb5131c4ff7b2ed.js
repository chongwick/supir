function test1() {
  // Trigger overflow when converting/truncating double to integer.
  // Divide by 10 to avoid overflow when smi-tagging at the end.
  return Math.floor(-100000000000.5) / 10;
};
__native_PrepareFunctionForOptimization(test1);
function test2() {
  // Trigger no overflow.
  return Math.floor(-100.2);
};
__native_PrepareFunctionForOptimization(test2);
function test3() {
  // Trigger overflow when compensating by subtracting after compare.
  // Divide by 10 to avoid overflow when smi-tagging at the end.
  return Math.floor(-2147483648.1) / 10;
};
__native_PrepareFunctionForOptimization(test3);
test1();
test1();
__native_OptimizeFunctionOnNextCall(test1);
test2();
test2();
__native_OptimizeFunctionOnNextCall(test2);
test3();
test3();
__native_OptimizeFunctionOnNextCall(test3);

assertEquals(-10000000000.1, test1());
assertEquals(-101, test2());
assertEquals(-214748364.9, test3());
