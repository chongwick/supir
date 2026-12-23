function test_lazy_override_builtin(builtin_func) {
    const arr = [builtin_func];
    builtin_func.prototype.add = function () {};
    builtin_func.prototype.foo = "1";
    return new builtin_func(arr);
}

function assert_test_lazy_override_builtin(builtin_instance) {
  assertEquals(builtin_instance.foo,"1");
}

// prettier-ignore
function run(){
assert_test_lazy_override_builtin(test_lazy_override_builtin(Set));
__native_CompileBaseline(test_lazy_override_builtin);
assert_test_lazy_override_builtin(test_lazy_override_builtin(Set));
__native_PrepareFunctionForOptimization(test_lazy_override_builtin);
assert_test_lazy_override_builtin(test_lazy_override_builtin(Set));
assert_test_lazy_override_builtin(test_lazy_override_builtin(Set));
__native_OptimizeMaglevOnNextCall(test_lazy_override_builtin);
assert_test_lazy_override_builtin(test_lazy_override_builtin(Set));
assertOptimized(test_lazy_override_builtin);
assertMaglevved(test_lazy_override_builtin);
assert_test_lazy_override_builtin(test_lazy_override_builtin(Set));
__native_OptimizeFunctionOnNextCall(test_lazy_override_builtin);
assert_test_lazy_override_builtin(test_lazy_override_builtin(Set));
assertOptimized(test_lazy_override_builtin);
assert_test_lazy_override_builtin(test_lazy_override_builtin(Set));
}

run();
