let keep_alive = [];

function test_object_assign(){
  function foo(){};
  foo.prototype.key_1 = function () {return "OK"};
  foo.prototype.key_2 = function () {};
  const returnedTarget = Object.assign({}, foo.prototype);
  keep_alive.push(foo, foo.prototype, returnedTarget);
  return returnedTarget.key_1();
}

function assert_test_object_assign(result) {
  assertEquals(result, "OK");
}

// prettier-ignore
function run(){
assert_test_object_assign(test_object_assign());
__native_CompileBaseline(test_object_assign);
assert_test_object_assign(test_object_assign());
__native_PrepareFunctionForOptimization(test_object_assign);
assert_test_object_assign(test_object_assign());
assert_test_object_assign(test_object_assign());
__native_OptimizeMaglevOnNextCall(test_object_assign);
assert_test_object_assign(test_object_assign());
assertOptimized(test_object_assign);
assertMaglevved(test_object_assign);
assert_test_object_assign(test_object_assign());
__native_OptimizeFunctionOnNextCall(test_object_assign);
assert_test_object_assign(test_object_assign());
assertOptimized(test_object_assign);
assert_test_object_assign(test_object_assign());
}

run();
