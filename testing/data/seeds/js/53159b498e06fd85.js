function test_not_proto_assign_seq() {
  function test_function() {}
  test_function.prototype = [];

  test_function.prototype["0"] = function () {
    return "test_function.prototype.func";
  };
  test_function.prototype["1"] = () => {
    return "test_function.prototype.arrow_func";
  };
  test_function.prototype["2"] = 1;

  return test_function;
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_not_proto_assign_seq(test_function) {
  keep_alive.push(test_function);
  assertEquals(test_function.prototype["0"](), "test_function.prototype.func");
  assertEquals(
    test_function.prototype["1"](),
    "test_function.prototype.arrow_func",
  );
  assertEquals(test_function.prototype["2"], 1);
}

// prettier-ignore
function run(){
assert_test_not_proto_assign_seq(test_not_proto_assign_seq());
__native_CompileBaseline(test_not_proto_assign_seq);
assert_test_not_proto_assign_seq(test_not_proto_assign_seq());
__native_PrepareFunctionForOptimization(test_not_proto_assign_seq);
assert_test_not_proto_assign_seq(test_not_proto_assign_seq());
assert_test_not_proto_assign_seq(test_not_proto_assign_seq());
__native_OptimizeMaglevOnNextCall(test_not_proto_assign_seq);
assert_test_not_proto_assign_seq(test_not_proto_assign_seq());
assertOptimized(test_not_proto_assign_seq);
assertMaglevved(test_not_proto_assign_seq);
assert_test_not_proto_assign_seq(test_not_proto_assign_seq());
__native_OptimizeFunctionOnNextCall(test_not_proto_assign_seq);
assert_test_not_proto_assign_seq(test_not_proto_assign_seq());
assertOptimized(test_not_proto_assign_seq);
assert_test_not_proto_assign_seq(test_not_proto_assign_seq());
}

run();
