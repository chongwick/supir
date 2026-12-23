function test_frozen_objects() {
  "use strict";
  function test_function() {}

  Object["freeze"](test_function.prototype);
  assertThrows(() => {
    test_function.prototype.smi_1 = 1;
    test_function.prototype.smi_2 = 2;
  }, TypeError);
  return new test_function();
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_frozen_objects(test_object) {
  keep_alive.push(test_object);
  assertEquals(test_object.smi_1, undefined);
  assertEquals(test_object.smi_2, undefined);
}

// prettier-ignore
function run(){
assert_test_frozen_objects(test_frozen_objects());
__native_CompileBaseline(test_frozen_objects);
assert_test_frozen_objects(test_frozen_objects());
__native_PrepareFunctionForOptimization(test_frozen_objects);
assert_test_frozen_objects(test_frozen_objects());
assert_test_frozen_objects(test_frozen_objects());
__native_OptimizeMaglevOnNextCall(test_frozen_objects);
assert_test_frozen_objects(test_frozen_objects());
assertOptimized(test_frozen_objects);
assertMaglevved(test_frozen_objects);
assert_test_frozen_objects(test_frozen_objects());
__native_OptimizeFunctionOnNextCall(test_frozen_objects);
assert_test_frozen_objects(test_frozen_objects());
assertOptimized(test_frozen_objects);
assert_test_frozen_objects(test_frozen_objects());
}

run();
