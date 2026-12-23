function OptimizeTruncatingBinaryOp(func) {
  __native_PrepareFunctionForOptimization(func);
  func(42, -2);
  func(31, undefined);
  __native_OptimizeFunctionOnNextCall(func);
  func(-1, 2.1);
  assertOptimized(func);
}

// SAR
OptimizeTruncatingBinaryOp(function(a, b) { return a >> b; });
// SHR
OptimizeTruncatingBinaryOp(function(a, b) { return a >>> b; });
// SHL
OptimizeTruncatingBinaryOp(function(a, b) { return a << b; });
// BIT_AND
OptimizeTruncatingBinaryOp(function(a, b) { return a & b; });
// BIT_OR
OptimizeTruncatingBinaryOp(function(a, b) { return a | b; });
// BIT_XOR
OptimizeTruncatingBinaryOp(function(a, b) { return a ^ b; });
