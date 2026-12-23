function test_proto_of_prototype_assigned() {
  function test_function() {}

  test_function.prototype.func = function () {
    return "test_function.prototype.func";
  };
  test_function.prototype.__proto__ = Object.prototype.__proto__;
  test_function.prototype.smi = 1;

  return new test_function();
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_proto_of_prototype_assigned(test_instance) {
  keep_alive.push(test_instance);
  assertEquals(test_instance.func(), "test_function.prototype.func");
  assertEquals(test_instance.smi, 1);
}

// prettier-ignore
function run(){
assert_test_proto_of_prototype_assigned(test_proto_of_prototype_assigned());
__native_CompileBaseline(test_proto_of_prototype_assigned);
assert_test_proto_of_prototype_assigned(test_proto_of_prototype_assigned());
__native_PrepareFunctionForOptimization(test_proto_of_prototype_assigned);
assert_test_proto_of_prototype_assigned(test_proto_of_prototype_assigned());
assert_test_proto_of_prototype_assigned(test_proto_of_prototype_assigned());
__native_OptimizeMaglevOnNextCall(test_proto_of_prototype_assigned);
assert_test_proto_of_prototype_assigned(test_proto_of_prototype_assigned());
assertOptimized(test_proto_of_prototype_assigned);
assertMaglevved(test_proto_of_prototype_assigned);
assert_test_proto_of_prototype_assigned(test_proto_of_prototype_assigned());
__native_OptimizeFunctionOnNextCall(test_proto_of_prototype_assigned);
assert_test_proto_of_prototype_assigned(test_proto_of_prototype_assigned());
assertOptimized(test_proto_of_prototype_assigned);
assert_test_proto_of_prototype_assigned(test_proto_of_prototype_assigned());
}

run();
