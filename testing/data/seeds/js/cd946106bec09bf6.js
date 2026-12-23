function test_object_values() {
  function foo(){};
  foo.prototype.key_1 = function () {return "ok"};
  foo.prototype.key_2 = function () {};
  return Object.values(foo.prototype);
}

function assert_test_object_values(result) {
  assertEquals(result.length, 2);
}

// prettier-ignore
function run(){
assert_test_object_values(test_object_values());
__native_CompileBaseline(test_object_values);
assert_test_object_values(test_object_values());
__native_PrepareFunctionForOptimization(test_object_values);
assert_test_object_values(test_object_values());
assert_test_object_values(test_object_values());
__native_OptimizeMaglevOnNextCall(test_object_values);
assert_test_object_values(test_object_values());
assertOptimized(test_object_values);
assertMaglevved(test_object_values);
assert_test_object_values(test_object_values());
__native_OptimizeFunctionOnNextCall(test_object_values);
assert_test_object_values(test_object_values());
assertOptimized(test_object_values);
assert_test_object_values(test_object_values());
}

run();
