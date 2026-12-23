function unaryMinusTest(x) {
  var g = (1 << x) | 0;
  // Optimized code will contain a LMulI with -1 as right operand.
  return (g & -g) - 1 | 0;
}

__native_PrepareFunctionForOptimization(unaryMinusTest);
unaryMinusTest(3);
unaryMinusTest(3);
__native_OptimizeFunctionOnNextCall(unaryMinusTest);
unaryMinusTest(3);
assertOptimized(unaryMinusTest);

// Deopt on kMinInt
unaryMinusTest(31);
// TODO(v8:13245): Investigate why this assertion fails and what intended
// behavior is.
// assertUnoptimized(unaryMinusTest);
__native_PrepareFunctionForOptimization(unaryMinusTest);

// We should have learned something from the deopt.
unaryMinusTest(31);
__native_OptimizeFunctionOnNextCall(unaryMinusTest);
unaryMinusTest(31);
assertOptimized(unaryMinusTest);
