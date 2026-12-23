function test_assign_key_multiple_times() {
  function test_function() {}

  test_function.prototype.smi = function () {
    return "test_function.prototype.func";
  };
  test_function.prototype.smi = () => {
    return "test_function.prototype.arrow_func";
  };
  test_function.prototype.smi = 1;

  return new test_function();
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_assign_key_multiple_times(x) {
  keep_alive.push(x);
  assertEquals(x.smi, 1);
}

// prettier-ignore
function run(){
assert_test_assign_key_multiple_times(test_assign_key_multiple_times());
__native_CompileBaseline(test_assign_key_multiple_times);
assert_test_assign_key_multiple_times(test_assign_key_multiple_times());
__native_PrepareFunctionForOptimization(test_assign_key_multiple_times);
assert_test_assign_key_multiple_times(test_assign_key_multiple_times());
assert_test_assign_key_multiple_times(test_assign_key_multiple_times());
__native_OptimizeMaglevOnNextCall(test_assign_key_multiple_times);
assert_test_assign_key_multiple_times(test_assign_key_multiple_times());
assertOptimized(test_assign_key_multiple_times);
assertMaglevved(test_assign_key_multiple_times);
assert_test_assign_key_multiple_times(test_assign_key_multiple_times());
__native_OptimizeFunctionOnNextCall(test_assign_key_multiple_times);
assert_test_assign_key_multiple_times(test_assign_key_multiple_times());
assertOptimized(test_assign_key_multiple_times);
assert_test_assign_key_multiple_times(test_assign_key_multiple_times());
}

run();
