function test_different_left_most_var() {
  // Note: This code should not generate a SetPrototypeProperties Instruction
  function foo() {}
  function bar() {}

  foo.prototype.k1 = 1;
  bar.prototype.k1 = 2;
  foo.prototype.k2 = 3;
  bar.prototype.k2 = 4;

  return [foo, bar];
}

function assert_test_different_left_most_var(arr) {
  assertEquals(arr[0].prototype.k1, 1);
  assertEquals(arr[1].prototype.k1, 2);
  assertEquals(arr[0].prototype.k2, 3);
  assertEquals(arr[1].prototype.k2, 4);
}

// prettier-ignore
function run(){
assert_test_different_left_most_var(test_different_left_most_var());
__native_CompileBaseline(test_different_left_most_var);
assert_test_different_left_most_var(test_different_left_most_var());
__native_PrepareFunctionForOptimization(test_different_left_most_var);
assert_test_different_left_most_var(test_different_left_most_var());
assert_test_different_left_most_var(test_different_left_most_var());
__native_OptimizeMaglevOnNextCall(test_different_left_most_var);
assert_test_different_left_most_var(test_different_left_most_var());
assertOptimized(test_different_left_most_var);
assertMaglevved(test_different_left_most_var);
assert_test_different_left_most_var(test_different_left_most_var());
__native_OptimizeFunctionOnNextCall(test_different_left_most_var);
assert_test_different_left_most_var(test_different_left_most_var());
assertOptimized(test_different_left_most_var);
assert_test_different_left_most_var(test_different_left_most_var());
}

run();
