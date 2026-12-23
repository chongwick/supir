function test_different_objects() {
  function F() {}
  function G() {}
  F.prototype.a = 1;
  G.prototype.b = 2;  // Different object
  F.prototype.c = 3;
  return { F, G };
}

function assert_test_different_objects(res) {
  const F = res.F;
  const G = res.G;
  assertEquals(1, F.prototype.a);
  assertEquals(2, G.prototype.b);
  assertEquals(3, F.prototype.c);
}

// prettier-ignore
function run(){
assert_test_different_objects(test_different_objects());
__native_CompileBaseline(test_different_objects);
assert_test_different_objects(test_different_objects());
__native_PrepareFunctionForOptimization(test_different_objects);
assert_test_different_objects(test_different_objects());
assert_test_different_objects(test_different_objects());
__native_OptimizeMaglevOnNextCall(test_different_objects);
assert_test_different_objects(test_different_objects());
assertOptimized(test_different_objects);
assertMaglevved(test_different_objects);
assert_test_different_objects(test_different_objects());
__native_OptimizeFunctionOnNextCall(test_different_objects);
assert_test_different_objects(test_different_objects());
assertOptimized(test_different_objects);
assert_test_different_objects(test_different_objects());
}

run();
