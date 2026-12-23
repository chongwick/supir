function test_slow_path_non_extensible() {
  function F() {}
  Object.preventExtensions(F.prototype);
  F.prototype.a = 1;
  F.prototype.b = 2;
  return F;
}

function assert_test_slow_path_non_extensible(F) {
  assertFalse(Object.hasOwn(F.prototype, "a"));
  assertFalse(Object.hasOwn(F.prototype, "b"));
}

// prettier-ignore
function run(){
assert_test_slow_path_non_extensible(test_slow_path_non_extensible());
__native_CompileBaseline(test_slow_path_non_extensible);
assert_test_slow_path_non_extensible(test_slow_path_non_extensible());
__native_PrepareFunctionForOptimization(test_slow_path_non_extensible);
assert_test_slow_path_non_extensible(test_slow_path_non_extensible());
assert_test_slow_path_non_extensible(test_slow_path_non_extensible());
__native_OptimizeMaglevOnNextCall(test_slow_path_non_extensible);
assert_test_slow_path_non_extensible(test_slow_path_non_extensible());
assertOptimized(test_slow_path_non_extensible);
assertMaglevved(test_slow_path_non_extensible);
assert_test_slow_path_non_extensible(test_slow_path_non_extensible());
__native_OptimizeFunctionOnNextCall(test_slow_path_non_extensible);
assert_test_slow_path_non_extensible(test_slow_path_non_extensible());
assertOptimized(test_slow_path_non_extensible);
assert_test_slow_path_non_extensible(test_slow_path_non_extensible());
}

run();
