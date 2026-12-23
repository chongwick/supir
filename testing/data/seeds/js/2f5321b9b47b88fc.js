let obj = {v: 3};

(function() {
  function test_and(x) {
    return x.v & (3 << 29);
  }

  obj.v = -1;
  __native_PrepareFunctionForOptimization(test_and);
  const result_i = test_and(obj);

  __native_OptimizeFunctionOnNextCall(test_and);
  const result_c = test_and(obj);

  assertEquals(result_i, result_c);
})();

(function() {
  function test_or(x) {
    return x.v | (3 << 29);
  }

  obj.v = 1 << 29;
  __native_PrepareFunctionForOptimization(test_or);
  const result_i = test_or(obj);

  __native_OptimizeFunctionOnNextCall(test_or);
  const result_c = test_or(obj);

  assertEquals(result_i, result_c);
})();

(function() {
  function test_xor(x) {
    return x.v ^ (3 << 29);
  }

  obj.v = 1 << 29;
  __native_PrepareFunctionForOptimization(test_xor);
  const result_i = test_xor(obj);

  __native_OptimizeFunctionOnNextCall(test_xor);
  const result_c = test_xor(obj);

  assertEquals(result_i, result_c);
})();
