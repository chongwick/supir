function test_functions_optimization() {
  function F() {}
  F.prototype.func1 = function () {
    return 1;
  };
  F.prototype.func2 = function () {
    return 2;
  };
  return F;
}

function assert_test_functions_optimization(F) {
  const f = new F();
  assertEquals(1, f.func1());
  assertEquals(2, f.func2());
}

// prettier-ignore
function run(){
assert_test_functions_optimization(test_functions_optimization());
__native_CompileBaseline(test_functions_optimization);
assert_test_functions_optimization(test_functions_optimization());
__native_PrepareFunctionForOptimization(test_functions_optimization);
assert_test_functions_optimization(test_functions_optimization());
assert_test_functions_optimization(test_functions_optimization());
__native_OptimizeMaglevOnNextCall(test_functions_optimization);
assert_test_functions_optimization(test_functions_optimization());
assertOptimized(test_functions_optimization);
assertMaglevved(test_functions_optimization);
assert_test_functions_optimization(test_functions_optimization());
__native_OptimizeFunctionOnNextCall(test_functions_optimization);
assert_test_functions_optimization(test_functions_optimization());
assertOptimized(test_functions_optimization);
assert_test_functions_optimization(test_functions_optimization());
}

run();
