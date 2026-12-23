function test_not_function() {
  var F = {};
  F.prototype = {};

  F.prototype.a = 1;
  F.prototype.b = 2;
  return F;
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_not_function(F) {
  keep_alive.push(F);
  assertEquals(1, F.prototype.a);
  assertEquals(2, F.prototype.b);
}

// prettier-ignore
function run(){
assert_test_not_function(test_not_function());
__native_CompileBaseline(test_not_function);
assert_test_not_function(test_not_function());
__native_PrepareFunctionForOptimization(test_not_function);
assert_test_not_function(test_not_function());
assert_test_not_function(test_not_function());
__native_OptimizeMaglevOnNextCall(test_not_function);
assert_test_not_function(test_not_function());
assertOptimized(test_not_function);
assertMaglevved(test_not_function);
assert_test_not_function(test_not_function());
__native_OptimizeFunctionOnNextCall(test_not_function);
assert_test_not_function(test_not_function());
assertOptimized(test_not_function);
assert_test_not_function(test_not_function());
}

run();
