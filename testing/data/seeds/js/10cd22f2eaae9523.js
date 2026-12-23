function test_strict_mode() {
  "use strict";
  function F() {}
  F.prototype.a = 1;
  F.prototype.b = 2;
  return F;
}

function assert_test_strict_mode(F) {
  assertEquals(1, F.prototype.a);
  assertEquals(2, F.prototype.b);
}

// prettier-ignore
function run(){
assert_test_strict_mode(test_strict_mode());
__native_CompileBaseline(test_strict_mode);
assert_test_strict_mode(test_strict_mode());
__native_PrepareFunctionForOptimization(test_strict_mode);
assert_test_strict_mode(test_strict_mode());
assert_test_strict_mode(test_strict_mode());
__native_OptimizeMaglevOnNextCall(test_strict_mode);
assert_test_strict_mode(test_strict_mode());
assertOptimized(test_strict_mode);
assertMaglevved(test_strict_mode);
assert_test_strict_mode(test_strict_mode());
__native_OptimizeFunctionOnNextCall(test_strict_mode);
assert_test_strict_mode(test_strict_mode());
assertOptimized(test_strict_mode);
assert_test_strict_mode(test_strict_mode());
}

run();
