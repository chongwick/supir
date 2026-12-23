function test_arrow_function() {
  var test_arrow_func = () => {};

  Object.defineProperty(test_arrow_func, "prototype", {
    value: {},
  });

  test_arrow_func.prototype.func = function () {
    return "test_function.prototype.func";
  };
  test_arrow_func.prototype.arrow_func = () => {
    return "test_function.prototype.arrow_func";
  };
  test_arrow_func.prototype.smi = 1;
  test_arrow_func.prototype.str = "test_function.prototype.str";
  return test_arrow_func;
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_arrow_function(test_arrow_func) {
  keep_alive.push(test_arrow_func);
  assertEquals(
    test_arrow_func.prototype.func(),
    "test_function.prototype.func",
  );
  assertEquals(
    test_arrow_func.prototype.arrow_func(),
    "test_function.prototype.arrow_func",
  );
  assertEquals(test_arrow_func.prototype.smi, 1);
  assertEquals(test_arrow_func.prototype.str, "test_function.prototype.str");
}

// prettier-ignore
function run(){
assert_test_arrow_function(test_arrow_function());
__native_CompileBaseline(test_arrow_function);
assert_test_arrow_function(test_arrow_function());
__native_PrepareFunctionForOptimization(test_arrow_function);
assert_test_arrow_function(test_arrow_function());
assert_test_arrow_function(test_arrow_function());
__native_OptimizeMaglevOnNextCall(test_arrow_function);
assert_test_arrow_function(test_arrow_function());
assertOptimized(test_arrow_function);
assertMaglevved(test_arrow_function);
assert_test_arrow_function(test_arrow_function());
__native_OptimizeFunctionOnNextCall(test_arrow_function);
assert_test_arrow_function(test_arrow_function());
assertOptimized(test_arrow_function);
assert_test_arrow_function(test_arrow_function());
}

run();
