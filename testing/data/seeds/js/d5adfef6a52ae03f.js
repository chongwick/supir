function test_eval_return_last_set_property() {
  return eval(`
    function Foo(){}
    Foo.prototype.k1 = 1;
    Foo.prototype.k2 = 2;
    Foo.prototype.k3 = 3;
  `);
}

function assert_test_eval_return_last_set_property(result) {
  assertEquals(3, result);
}

// prettier-ignore
function run(){
assert_test_eval_return_last_set_property(test_eval_return_last_set_property());
__native_CompileBaseline(test_eval_return_last_set_property);
assert_test_eval_return_last_set_property(test_eval_return_last_set_property());
__native_PrepareFunctionForOptimization(test_eval_return_last_set_property);
assert_test_eval_return_last_set_property(test_eval_return_last_set_property());
assert_test_eval_return_last_set_property(test_eval_return_last_set_property());
__native_OptimizeMaglevOnNextCall(test_eval_return_last_set_property);
assert_test_eval_return_last_set_property(test_eval_return_last_set_property());
assertOptimized(test_eval_return_last_set_property);
assertMaglevved(test_eval_return_last_set_property);
assert_test_eval_return_last_set_property(test_eval_return_last_set_property());
__native_OptimizeFunctionOnNextCall(test_eval_return_last_set_property);
assert_test_eval_return_last_set_property(test_eval_return_last_set_property());
assertOptimized(test_eval_return_last_set_property);
assert_test_eval_return_last_set_property(test_eval_return_last_set_property());
}

run();
