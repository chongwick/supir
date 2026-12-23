function test_reflect_getOwnPropertyDescriptor(){
  function foo(){};
  foo.prototype.key_1 = function () {};
  foo.prototype.key_2 = function () {};
  var desc = Reflect.getOwnPropertyDescriptor(foo.prototype, "key_1");
  return desc.value;
}

function assert_test_reflect_getOwnPropertyDescriptor(result) {
  assertEquals(typeof result, "function");
}

// prettier-ignore
function run(){
assert_test_reflect_getOwnPropertyDescriptor(test_reflect_getOwnPropertyDescriptor());
__native_CompileBaseline(test_reflect_getOwnPropertyDescriptor);
assert_test_reflect_getOwnPropertyDescriptor(test_reflect_getOwnPropertyDescriptor());
__native_PrepareFunctionForOptimization(test_reflect_getOwnPropertyDescriptor);
assert_test_reflect_getOwnPropertyDescriptor(test_reflect_getOwnPropertyDescriptor());
assert_test_reflect_getOwnPropertyDescriptor(test_reflect_getOwnPropertyDescriptor());
__native_OptimizeMaglevOnNextCall(test_reflect_getOwnPropertyDescriptor);
assert_test_reflect_getOwnPropertyDescriptor(test_reflect_getOwnPropertyDescriptor());
assertOptimized(test_reflect_getOwnPropertyDescriptor);
assertMaglevved(test_reflect_getOwnPropertyDescriptor);
assert_test_reflect_getOwnPropertyDescriptor(test_reflect_getOwnPropertyDescriptor());
__native_OptimizeFunctionOnNextCall(test_reflect_getOwnPropertyDescriptor);
assert_test_reflect_getOwnPropertyDescriptor(test_reflect_getOwnPropertyDescriptor());
assertOptimized(test_reflect_getOwnPropertyDescriptor);
assert_test_reflect_getOwnPropertyDescriptor(test_reflect_getOwnPropertyDescriptor());
}

run();
