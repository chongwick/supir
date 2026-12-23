function test_non_literal_value() {
  function F() {}
  var val = 10;
  F.prototype.a = val; // Non-literal value, should not be optimized
  F.prototype.b = 2;
  return F;
}

function assert_test_non_literal_value(F) {
  assertEquals(10, F.prototype.a);
  assertEquals(2, F.prototype.b);
}

// prettier-ignore
function run(){
assert_test_non_literal_value(test_non_literal_value());
__native_CompileBaseline(test_non_literal_value);
assert_test_non_literal_value(test_non_literal_value());
__native_PrepareFunctionForOptimization(test_non_literal_value);
assert_test_non_literal_value(test_non_literal_value());
assert_test_non_literal_value(test_non_literal_value());
__native_OptimizeMaglevOnNextCall(test_non_literal_value);
assert_test_non_literal_value(test_non_literal_value());
assertOptimized(test_non_literal_value);
assertMaglevved(test_non_literal_value);
assert_test_non_literal_value(test_non_literal_value());
__native_OptimizeFunctionOnNextCall(test_non_literal_value);
assert_test_non_literal_value(test_non_literal_value());
assertOptimized(test_non_literal_value);
assert_test_non_literal_value(test_non_literal_value());
}

run();
