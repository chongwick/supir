function test_has_setters() {
  function test_function() {}

  Object.defineProperty(test_function.prototype, "key", {
    set(x) {
      test_function.prototype = {};
    },
  });

  test_function.prototype.func = function () {
    return "test_function.prototype.func";
  };
  test_function.prototype.arrow_func = () => {
    return "test_function.prototype.arrow_func";
  };
  test_function.prototype.key = "key";
  test_function.prototype.smi = 1;
  test_function.prototype.str = "test_function.prototype.str";

  return new test_function();
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_has_setters(test_instance) {
  keep_alive.push(test_instance);
  assertEquals(Object.keys(test_instance.__proto__).length, 2);
  assertEquals(test_instance.smi, 1);
  assertEquals(test_instance.str, "test_function.prototype.str");
}

// prettier-ignore
function run(){
assert_test_has_setters(test_has_setters());
__native_CompileBaseline(test_has_setters);
assert_test_has_setters(test_has_setters());
__native_PrepareFunctionForOptimization(test_has_setters);
assert_test_has_setters(test_has_setters());
assert_test_has_setters(test_has_setters());
__native_OptimizeMaglevOnNextCall(test_has_setters);
assert_test_has_setters(test_has_setters());
assertOptimized(test_has_setters);
assertMaglevved(test_has_setters);
assert_test_has_setters(test_has_setters());
__native_OptimizeFunctionOnNextCall(test_has_setters);
assert_test_has_setters(test_has_setters());
assertOptimized(test_has_setters);
assert_test_has_setters(test_has_setters());
}

run();
