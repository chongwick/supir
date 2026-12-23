function test_null_prototype() {
  function test_function() {}

  test_function.prototype = null;
  assertThrows(() => {
    test_function.prototype.func = function () {
      return "test_function.prototype.func";
    };
    test_function.prototype.arrow_func = () => {
      return "test_function.prototype.arrow_func";
    };
    test_function.prototype.smi = 1;
    test_function.prototype.str = "test_function.prototype.str";
    test_function.prototype.key = 1;

    let test_instance = new test_function();
    assertEquals(test_instance.func(), "test_function.prototype.func");
    assertEquals(
      test_instance.arrow_func(),
      "test_function.prototype.arrow_func",
    );
    assertEquals(test_instance.smi, 1);
    assertEquals(test_instance.str, "test_function.prototype.str");
    assertEquals(test_instance.key, 0);
  }, TypeError);
}

test_null_prototype();
__native_CompileBaseline(test_null_prototype);
test_null_prototype();
__native_PrepareFunctionForOptimization(test_null_prototype);
test_null_prototype();
test_null_prototype();
__native_OptimizeMaglevOnNextCall(test_null_prototype);
test_null_prototype();
assertOptimized(test_null_prototype);
assertMaglevved(test_null_prototype);
test_null_prototype();
__native_OptimizeFunctionOnNextCall(test_null_prototype);
test_null_prototype();
assertOptimized(test_null_prototype);
test_null_prototype();
