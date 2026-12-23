function test_has_prototype_keys() {
  const test_object = {};
  Object.defineProperty(test_object, "prototype", {
    value: {},
  });

  test_object.prototype.func = function () {
    return "test_object.prototype.func";
  };
  test_object.prototype.arrow_func = () => {
    return "test_object.prototype.arrow_func";
  };
  test_object.prototype.smi = 1;
  test_object.prototype.str = "test_object.prototype.str";

  return test_object;
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_has_prototype_keys(test_object) {
  keep_alive.push(test_object);
  assertEquals(test_object.prototype.func(), "test_object.prototype.func");
  assertEquals(
    test_object.prototype.arrow_func(),
    "test_object.prototype.arrow_func",
  );
  assertEquals(test_object.prototype.smi, 1);
  assertEquals(test_object.prototype.str, "test_object.prototype.str");
}

// prettier-ignore
function run(){
assert_test_has_prototype_keys(test_has_prototype_keys());
__native_CompileBaseline(test_has_prototype_keys);
assert_test_has_prototype_keys(test_has_prototype_keys());
__native_PrepareFunctionForOptimization(test_has_prototype_keys);
assert_test_has_prototype_keys(test_has_prototype_keys());
assert_test_has_prototype_keys(test_has_prototype_keys());
__native_OptimizeMaglevOnNextCall(test_has_prototype_keys);
assert_test_has_prototype_keys(test_has_prototype_keys());
assertOptimized(test_has_prototype_keys);
assertMaglevved(test_has_prototype_keys);
assert_test_has_prototype_keys(test_has_prototype_keys());
__native_OptimizeFunctionOnNextCall(test_has_prototype_keys);
assert_test_has_prototype_keys(test_has_prototype_keys());
assertOptimized(test_has_prototype_keys);
assert_test_has_prototype_keys(test_has_prototype_keys());
}

run();
