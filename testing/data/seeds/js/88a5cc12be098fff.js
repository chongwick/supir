function test_slow_path_modified_proto() {
  function F() {}
  // Add a property to prevent fast path (IsDefaultFunctionPrototype)
  Object.defineProperty(F.prototype, "existing", {
    value: 10,
    writable: true,
    configurable: true,
    enumerable: true,
  });

  F.prototype.a = 1;
  F.prototype.b = 2;
  return F;
}

function assert_test_slow_path_modified_proto(F) {
  assertEquals(1, F.prototype.a);
  assertEquals(2, F.prototype.b);
  assertEquals(10, F.prototype.existing);
}

// prettier-ignore
function run(){
assert_test_slow_path_modified_proto(test_slow_path_modified_proto());
__native_CompileBaseline(test_slow_path_modified_proto);
assert_test_slow_path_modified_proto(test_slow_path_modified_proto());
__native_PrepareFunctionForOptimization(test_slow_path_modified_proto);
assert_test_slow_path_modified_proto(test_slow_path_modified_proto());
assert_test_slow_path_modified_proto(test_slow_path_modified_proto());
__native_OptimizeMaglevOnNextCall(test_slow_path_modified_proto);
assert_test_slow_path_modified_proto(test_slow_path_modified_proto());
assertOptimized(test_slow_path_modified_proto);
assertMaglevved(test_slow_path_modified_proto);
assert_test_slow_path_modified_proto(test_slow_path_modified_proto());
__native_OptimizeFunctionOnNextCall(test_slow_path_modified_proto);
assert_test_slow_path_modified_proto(test_slow_path_modified_proto());
assertOptimized(test_slow_path_modified_proto);
assert_test_slow_path_modified_proto(test_slow_path_modified_proto());
}

run();
