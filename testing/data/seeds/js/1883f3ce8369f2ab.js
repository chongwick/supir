function test_shadow_properties() {
  function F() {}
  // This might trigger slow path if we are not careful, or check
  // if it shadows object properties.
  // Assigning 'toString' which exists on Object.prototype.
  F.prototype.toString = function () {
    return 'F';
  };
  F.prototype.valueOf = function () {
    return 123;
  };
  return F;
}

function assert_test_shadow_properties(F) {
  const f = new F();
  assertEquals('F', f.toString());
  assertEquals(123, f.valueOf());
  assertEquals('F', F.prototype.toString());
}

// prettier-ignore
function run(){
assert_test_shadow_properties(test_shadow_properties());
__native_CompileBaseline(test_shadow_properties);
assert_test_shadow_properties(test_shadow_properties());
__native_PrepareFunctionForOptimization(test_shadow_properties);
assert_test_shadow_properties(test_shadow_properties());
assert_test_shadow_properties(test_shadow_properties());
__native_OptimizeMaglevOnNextCall(test_shadow_properties);
assert_test_shadow_properties(test_shadow_properties());
assertOptimized(test_shadow_properties);
assertMaglevved(test_shadow_properties);
assert_test_shadow_properties(test_shadow_properties());
__native_OptimizeFunctionOnNextCall(test_shadow_properties);
assert_test_shadow_properties(test_shadow_properties());
assertOptimized(test_shadow_properties);
assert_test_shadow_properties(test_shadow_properties());
}

run();
