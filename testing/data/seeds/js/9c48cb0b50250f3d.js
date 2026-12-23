function test_reflect_get(){
  function foo(){};
  foo.prototype.key_1 = function () {return "OK"};
  foo.prototype.key_2 = function () {};
  return Reflect.get(foo.prototype, "key_1")();
}

function assert_test_reflect_get(result) {
  assertEquals(result, "OK");
}

// prettier-ignore
function run(){
assert_test_reflect_get(test_reflect_get());
__native_CompileBaseline(test_reflect_get);
assert_test_reflect_get(test_reflect_get());
__native_PrepareFunctionForOptimization(test_reflect_get);
assert_test_reflect_get(test_reflect_get());
assert_test_reflect_get(test_reflect_get());
__native_OptimizeMaglevOnNextCall(test_reflect_get);
assert_test_reflect_get(test_reflect_get());
assertOptimized(test_reflect_get);
assertMaglevved(test_reflect_get);
assert_test_reflect_get(test_reflect_get());
__native_OptimizeFunctionOnNextCall(test_reflect_get);
assert_test_reflect_get(test_reflect_get());
assertOptimized(test_reflect_get);
assert_test_reflect_get(test_reflect_get());
}

run();
