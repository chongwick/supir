function test_computed_property() {
  function F() {}
  const name = "a";
  F.prototype[name] = 1; // Computed property, should not be optimized
  F.prototype.b = 2;
  return F;
}

function assert_test_computed_property(F) {
  assertEquals(1, F.prototype.a);
  assertEquals(2, F.prototype.b);
}

// prettier-ignore
function run(){
assert_test_computed_property(test_computed_property());
__native_CompileBaseline(test_computed_property);
assert_test_computed_property(test_computed_property());
__native_PrepareFunctionForOptimization(test_computed_property);
assert_test_computed_property(test_computed_property());
assert_test_computed_property(test_computed_property());
__native_OptimizeMaglevOnNextCall(test_computed_property);
assert_test_computed_property(test_computed_property());
assertOptimized(test_computed_property);
assertMaglevved(test_computed_property);
assert_test_computed_property(test_computed_property());
__native_OptimizeFunctionOnNextCall(test_computed_property);
assert_test_computed_property(test_computed_property());
assertOptimized(test_computed_property);
assert_test_computed_property(test_computed_property());
}

run();
