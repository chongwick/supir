function test_prototype_proto_keys() {
  function test_function() {}
  var das_proto = {};
  Object.defineProperty(das_proto, "smi", {
    set(x) {
      test_function.prototype.str = "foo";
    },
    get() {
      return 0;
    },
  });

  test_function.prototype.func = function () {
    return "test_function.prototype.func";
  };
  test_function.prototype.arrow_func = () => {
    return "test_function.prototype.arrow_func";
  };
  test_function.prototype.__proto__ = das_proto;
  test_function.prototype.str = "test_function.prototype.str";
  test_function.prototype.smi = 1;

  return new test_function();
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_prototype_proto_keys(test_instance) {
  keep_alive.push(test_instance);
  assertEquals(test_instance.func(), "test_function.prototype.func");
  assertEquals(
    test_instance.arrow_func(),
    "test_function.prototype.arrow_func",
  );
  assertEquals(test_instance.smi, 0);
  assertEquals(test_instance.str, "foo");
}

// prettier-ignore
function run(){
assert_test_prototype_proto_keys(test_prototype_proto_keys());
__native_CompileBaseline(test_prototype_proto_keys);
assert_test_prototype_proto_keys(test_prototype_proto_keys());
__native_PrepareFunctionForOptimization(test_prototype_proto_keys);
assert_test_prototype_proto_keys(test_prototype_proto_keys());
assert_test_prototype_proto_keys(test_prototype_proto_keys());
__native_OptimizeMaglevOnNextCall(test_prototype_proto_keys);
assert_test_prototype_proto_keys(test_prototype_proto_keys());
assertOptimized(test_prototype_proto_keys);
assertMaglevved(test_prototype_proto_keys);
assert_test_prototype_proto_keys(test_prototype_proto_keys());
__native_OptimizeFunctionOnNextCall(test_prototype_proto_keys);
assert_test_prototype_proto_keys(test_prototype_proto_keys());
assertOptimized(test_prototype_proto_keys);
assert_test_prototype_proto_keys(test_prototype_proto_keys());
}

run();
