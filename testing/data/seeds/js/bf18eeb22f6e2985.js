function test_duplicate_properties() {
  function F() {}
  F.prototype.a = 1;
  F.prototype.b = 2;
  // Duplicate key breaks the sequence in the builder.
  // The first two assignments (a, b) might be optimized if count=2.
  // The third (a=3) will be a separate store.
  F.prototype.a = 3;
  return F;
}

function assert_test_duplicate_properties(F) {
  assertEquals(3, F.prototype.a);
  assertEquals(2, F.prototype.b);
}

// prettier-ignore
function run(){
assert_test_duplicate_properties(test_duplicate_properties());
__native_CompileBaseline(test_duplicate_properties);
assert_test_duplicate_properties(test_duplicate_properties());
__native_PrepareFunctionForOptimization(test_duplicate_properties);
assert_test_duplicate_properties(test_duplicate_properties());
assert_test_duplicate_properties(test_duplicate_properties());
__native_OptimizeMaglevOnNextCall(test_duplicate_properties);
assert_test_duplicate_properties(test_duplicate_properties());
assertOptimized(test_duplicate_properties);
assertMaglevved(test_duplicate_properties);
assert_test_duplicate_properties(test_duplicate_properties());
__native_OptimizeFunctionOnNextCall(test_duplicate_properties);
assert_test_duplicate_properties(test_duplicate_properties());
assertOptimized(test_duplicate_properties);
assert_test_duplicate_properties(test_duplicate_properties());
}

run();
