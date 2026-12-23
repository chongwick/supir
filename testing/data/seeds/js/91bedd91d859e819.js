function test_getOwnPropertyDescriptor(){
  function foo(){};
  foo.prototype.key_1 = function () {};
  foo.prototype.key_2 = function () {};
  var desc = Object.getOwnPropertyDescriptor(foo.prototype, "key_1");
  return desc.value;
}

function assert_test_getOwnPropertyDescriptor(result) {
  assertEquals(typeof result, "function");
}

// prettier-ignore
function run(){
assert_test_getOwnPropertyDescriptor(test_getOwnPropertyDescriptor());
__native_CompileBaseline(test_getOwnPropertyDescriptor);
assert_test_getOwnPropertyDescriptor(test_getOwnPropertyDescriptor());
__native_PrepareFunctionForOptimization(test_getOwnPropertyDescriptor);
assert_test_getOwnPropertyDescriptor(test_getOwnPropertyDescriptor());
assert_test_getOwnPropertyDescriptor(test_getOwnPropertyDescriptor());
__native_OptimizeMaglevOnNextCall(test_getOwnPropertyDescriptor);
assert_test_getOwnPropertyDescriptor(test_getOwnPropertyDescriptor());
assertOptimized(test_getOwnPropertyDescriptor);
assertMaglevved(test_getOwnPropertyDescriptor);
assert_test_getOwnPropertyDescriptor(test_getOwnPropertyDescriptor());
__native_OptimizeFunctionOnNextCall(test_getOwnPropertyDescriptor);
assert_test_getOwnPropertyDescriptor(test_getOwnPropertyDescriptor());
assertOptimized(test_getOwnPropertyDescriptor);
assert_test_getOwnPropertyDescriptor(test_getOwnPropertyDescriptor());
}

run();
