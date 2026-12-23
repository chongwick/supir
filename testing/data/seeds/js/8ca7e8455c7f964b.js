function gen_shrl_smi(y) {
  return function shrl_smi(x) { return x >>> y; };
}

function shrl_test(lhs, rhs, expected_result) {
  const shrl = gen_shrl_smi(rhs);

  // Warmup.
  __native_PrepareFunctionForOptimization(shrl);
  __native_ClearFunctionFeedback(shrl);
  shrl(1);
  __native_OptimizeMaglevOnNextCall(shrl);

  assertEquals(expected_result, shrl(lhs));
  assertMaglevved(shrl);

  __native_DeoptimizeFunction(shrl);
  assertEquals(expected_result, shrl(lhs));
}


function shrl_test_expect_deopt(lhs, rhs, expected_result) {
  const shrl = gen_shrl_smi(rhs);

  // Warmup.
  __native_PrepareFunctionForOptimization(shrl);
  __native_ClearFunctionFeedback(shrl);
  shrl(1);
  __native_OptimizeMaglevOnNextCall(shrl);

  assertEquals(expected_result, shrl(lhs));
  assertNotMaglevved(shrl);
}

shrl_test(8, 2, 2);
shrl_test(-1, 1, 2147483647);
shrl_test(-8, 2, 1073741822);
shrl_test(-8, 0, 4294967288);
shrl_test(-892396978, 0, 3402570318);
shrl_test(8, 10, 0);
shrl_test(8, 33, 4);
shrl_test_expect_deopt(0xFFFFFFFF, 0x3FFFFFFF, 1);
