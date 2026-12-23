let keep_alive = [];

function test_getOwnPropertyDescriptors(){
  function foo(){};
  foo.prototype.key_1 = function () {};
  foo.prototype.key_2 = function () {};
  var desc = Object.getOwnPropertyDescriptors(foo.prototype);
  keep_alive.push(foo, foo.prototype, desc);
  return desc.key_1.value;
}

function assert_test_getOwnPropertyDescriptors(result) {
  assertEquals(typeof result, "function");
}

// prettier-ignore
function run(){
assert_test_getOwnPropertyDescriptors(test_getOwnPropertyDescriptors());
__native_CompileBaseline(test_getOwnPropertyDescriptors);
assert_test_getOwnPropertyDescriptors(test_getOwnPropertyDescriptors());
__native_PrepareFunctionForOptimization(test_getOwnPropertyDescriptors);
assert_test_getOwnPropertyDescriptors(test_getOwnPropertyDescriptors());
assert_test_getOwnPropertyDescriptors(test_getOwnPropertyDescriptors());
__native_OptimizeMaglevOnNextCall(test_getOwnPropertyDescriptors);
assert_test_getOwnPropertyDescriptors(test_getOwnPropertyDescriptors());
assertOptimized(test_getOwnPropertyDescriptors);
assertMaglevved(test_getOwnPropertyDescriptors);
assert_test_getOwnPropertyDescriptors(test_getOwnPropertyDescriptors());
__native_OptimizeFunctionOnNextCall(test_getOwnPropertyDescriptors);
assert_test_getOwnPropertyDescriptors(test_getOwnPropertyDescriptors());
assertOptimized(test_getOwnPropertyDescriptors);
assert_test_getOwnPropertyDescriptors(test_getOwnPropertyDescriptors());
}

run();
