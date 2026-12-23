function test_count_limit() {
  function F() {}
  F.prototype.a = 1;
  F.prototype.b = 2;
  F.prototype.c = 3;
  F.prototype.d = 4;
  return F;
}

function assert_test_count_limit(F) {
  assertEquals(1, F.prototype.a);
  assertEquals(2, F.prototype.b);
  assertEquals(3, F.prototype.c);
  assertEquals(4, F.prototype.d);
}

// prettier-ignore
function run(){
assert_test_count_limit(test_count_limit());
__native_CompileBaseline(test_count_limit);
assert_test_count_limit(test_count_limit());
__native_PrepareFunctionForOptimization(test_count_limit);
assert_test_count_limit(test_count_limit());
assert_test_count_limit(test_count_limit());
__native_OptimizeMaglevOnNextCall(test_count_limit);
assert_test_count_limit(test_count_limit());
assertOptimized(test_count_limit);
assertMaglevved(test_count_limit);
assert_test_count_limit(test_count_limit());
__native_OptimizeFunctionOnNextCall(test_count_limit);
assert_test_count_limit(test_count_limit());
assertOptimized(test_count_limit);
assert_test_count_limit(test_count_limit());
}

run();
