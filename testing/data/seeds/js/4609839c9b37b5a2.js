function sarl(x, y) {
  return x >> y;
}

function sarl_test(lhs, rhs, expected_result) {
  // Warmup.
  __native_PrepareFunctionForOptimization(sarl);
  __native_ClearFunctionFeedback(sarl);
  sarl(1, 1);
  __native_OptimizeMaglevOnNextCall(sarl);

  assertEquals(expected_result, sarl(lhs, rhs));
  assertMaglevved(sarl);

  __native_DeoptimizeFunction(sarl);
  assertEquals(expected_result, sarl(lhs, rhs));
}

function sarl_test_expect_deopt(lhs, rhs, expected_result) {
  // Warmup.
  __native_PrepareFunctionForOptimization(sarl);
  __native_ClearFunctionFeedback(sarl);
  sarl(1, 1);
  __native_OptimizeMaglevOnNextCall(sarl);

  assertEquals(expected_result, sarl(lhs, rhs));
  assertNotMaglevved(sarl);
}

sarl_test(8, 2, 2);
sarl_test(-8, 2, -2);
sarl_test(-8, 0, -8);
sarl_test(8, 10, 0);
sarl_test(8, 33, 4);
sarl_test_expect_deopt(0xFFFFFFFF, 0x3FFFFFFF, -1);
