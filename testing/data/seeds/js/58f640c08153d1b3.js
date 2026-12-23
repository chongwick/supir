function test_constructor_assignment() {
  function F() {}
  F.prototype.a = 1;
  F.prototype.constructor = function G() {};
  F.prototype.b = 2;
  return F;
}

function assert_test_constructor_assignment(F) {
  assertEquals(1, F.prototype.a);
  assertEquals("G", F.prototype.constructor.name);
  assertEquals(2, F.prototype.b);
}

// prettier-ignore
function run(){
assert_test_constructor_assignment(test_constructor_assignment());
__native_CompileBaseline(test_constructor_assignment);
assert_test_constructor_assignment(test_constructor_assignment());
__native_PrepareFunctionForOptimization(test_constructor_assignment);
assert_test_constructor_assignment(test_constructor_assignment());
assert_test_constructor_assignment(test_constructor_assignment());
__native_OptimizeMaglevOnNextCall(test_constructor_assignment);
assert_test_constructor_assignment(test_constructor_assignment());
assertOptimized(test_constructor_assignment);
assertMaglevved(test_constructor_assignment);
assert_test_constructor_assignment(test_constructor_assignment());
__native_OptimizeFunctionOnNextCall(test_constructor_assignment);
assert_test_constructor_assignment(test_constructor_assignment());
assertOptimized(test_constructor_assignment);
assert_test_constructor_assignment(test_constructor_assignment());
}

run();
