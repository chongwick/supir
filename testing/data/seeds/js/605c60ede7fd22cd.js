function test_proto_assignment() {
  function F() {}
  F.prototype.a = 1;
  // Assignment to __proto__ is excluded from optimization.
  F.prototype.__proto__ = { x: 10 };
  F.prototype.b = 2;
  return F;
}

function assert_test_proto_assignment(F) {
  assertEquals(1, F.prototype.a);
  assertEquals(10, F.prototype.__proto__.x);
  assertEquals(2, F.prototype.b);
}

// prettier-ignore
function run(){
assert_test_proto_assignment(test_proto_assignment());
__native_CompileBaseline(test_proto_assignment);
assert_test_proto_assignment(test_proto_assignment());
__native_PrepareFunctionForOptimization(test_proto_assignment);
assert_test_proto_assignment(test_proto_assignment());
assert_test_proto_assignment(test_proto_assignment());
__native_OptimizeMaglevOnNextCall(test_proto_assignment);
assert_test_proto_assignment(test_proto_assignment());
assertOptimized(test_proto_assignment);
assertMaglevved(test_proto_assignment);
assert_test_proto_assignment(test_proto_assignment());
__native_OptimizeFunctionOnNextCall(test_proto_assignment);
assert_test_proto_assignment(test_proto_assignment());
assertOptimized(test_proto_assignment);
assert_test_proto_assignment(test_proto_assignment());
}

run();
