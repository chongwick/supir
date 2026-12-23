function test_object_entries() {
  function foo(){};
  foo.prototype.key_1 = function () {return "ok"};
  foo.prototype.key_2 = function () {};

  let res = [""];
  for (const [key, value] of Object.entries(foo.prototype)) {
    res.push(`${key}: ${value}`);
    value.call();
  }
  return res;
}

function assert_test_object_entries(result) {
  assertEquals(result.length, 3);
}

// prettier-ignore
function run(){
assert_test_object_entries(test_object_entries());
__native_CompileBaseline(test_object_entries);
assert_test_object_entries(test_object_entries());
__native_PrepareFunctionForOptimization(test_object_entries);
assert_test_object_entries(test_object_entries());
assert_test_object_entries(test_object_entries());
__native_OptimizeMaglevOnNextCall(test_object_entries);
assert_test_object_entries(test_object_entries());
assertOptimized(test_object_entries);
assertMaglevved(test_object_entries);
assert_test_object_entries(test_object_entries());
}

run();
