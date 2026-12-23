function test_before_after() {
  function test_function() {}
  let before = undefined;
  let after = undefined;

  before = "before";
  test_function.prototype.x = 1;
  test_function.prototype.y = 2;
  after = "after";

  return [new test_function(), before, after];
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_before_after(arr) {
  keep_alive.push(arr);
  assertEquals(arr[0].x, 1);
  assertEquals(arr[0].y, 2);
  assertEquals(arr[1], "before");
  assertEquals(arr[2], "after");
}

// prettier-ignore
function run(){
assert_test_before_after(test_before_after());
__native_CompileBaseline(test_before_after);
assert_test_before_after(test_before_after());
__native_PrepareFunctionForOptimization(test_before_after);
assert_test_before_after(test_before_after());
assert_test_before_after(test_before_after());
__native_OptimizeMaglevOnNextCall(test_before_after);
assert_test_before_after(test_before_after());
assertOptimized(test_before_after);
assertMaglevved(test_before_after);
assert_test_before_after(test_before_after());
__native_OptimizeFunctionOnNextCall(test_before_after);
assert_test_before_after(test_before_after());
assertOptimized(test_before_after);
assert_test_before_after(test_before_after());
}

run();
