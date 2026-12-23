function test_poison_default_proto() {
  Function.prototype.__proto__.smi = 1;

  function test_function() {}

  test_function.prototype.func = function () {
    return "test_function.prototype.func";
  };
  test_function.prototype.arrow_func = () => {
    return "test_function.prototype.arrow_func";
  };
  test_function.prototype.str = "test_function.prototype.str";
  return new test_function();
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_poison_default_proto(test_instance) {
  keep_alive.push(test_instance);
  assertEquals(test_instance.func(), "test_function.prototype.func");
  assertEquals(
    test_instance.arrow_func(),
    "test_function.prototype.arrow_func",
  );
  assertEquals(test_instance.smi, 1);
  assertEquals(test_instance.str, "test_function.prototype.str");
}

// prettier-ignore
function run(){
assert_test_poison_default_proto(test_poison_default_proto());
__native_CompileBaseline(test_poison_default_proto);
assert_test_poison_default_proto(test_poison_default_proto());
__native_PrepareFunctionForOptimization(test_poison_default_proto);
assert_test_poison_default_proto(test_poison_default_proto());
assert_test_poison_default_proto(test_poison_default_proto());
__native_OptimizeMaglevOnNextCall(test_poison_default_proto);
assert_test_poison_default_proto(test_poison_default_proto());
assertOptimized(test_poison_default_proto);
assertMaglevved(test_poison_default_proto);
assert_test_poison_default_proto(test_poison_default_proto());
__native_OptimizeFunctionOnNextCall(test_poison_default_proto);
assert_test_poison_default_proto(test_poison_default_proto());
assertOptimized(test_poison_default_proto);
assert_test_poison_default_proto(test_poison_default_proto());
}

run();
