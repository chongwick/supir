function test_iife() {
  function test_func() {}

  test_func.prototype.smi = 1;
  test_func.prototype.iife = function () {
    return "test_function.prototype.iife";
  };

  return new test_func();
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_iife(test_func) {
  keep_alive.push(test_func);
  assertEquals(test_func.iife(), "test_function.prototype.iife");
  assertEquals(test_func.smi, 1);
}

// prettier-ignore
function run(){
assert_test_iife(test_iife());
__native_CompileBaseline(test_iife);
assert_test_iife(test_iife());
__native_PrepareFunctionForOptimization(test_iife);
assert_test_iife(test_iife());
assert_test_iife(test_iife());
__native_OptimizeMaglevOnNextCall(test_iife);
assert_test_iife(test_iife());
assertOptimized(test_iife);
assertMaglevved(test_iife);
assert_test_iife(test_iife());
__native_OptimizeFunctionOnNextCall(test_iife);
assert_test_iife(test_iife());
assertOptimized(test_iife);
assert_test_iife(test_iife());
}

run();
