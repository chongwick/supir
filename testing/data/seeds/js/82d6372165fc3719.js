function test_basic_optimization() {
  function F() {}
  F.prototype.a = 1;
  F.prototype.b = 2;
  F.prototype.c = "string";
  F.prototype.d = null;
  return F;
}

function assert_test_basic_optimization(F) {
  const f = new F();
  assertEquals(1, f.a);
  assertEquals(2, f.b);
  assertEquals("string", f.c);
  assertEquals(null, f.d);
  assertEquals(1, F.prototype.a);
  assertEquals(2, F.prototype.b);
  assertEquals("string", F.prototype.c);
  assertEquals(null, F.prototype.d);

  // Verify descriptor properties (default: writable, enumerable, configurable)
  let desc = Object.getOwnPropertyDescriptor(F.prototype, "a");
  assertTrue(desc.writable);
  assertTrue(desc.enumerable);
  assertTrue(desc.configurable);
}

// prettier-ignore
function run(){
assert_test_basic_optimization(test_basic_optimization());
__native_CompileBaseline(test_basic_optimization);
assert_test_basic_optimization(test_basic_optimization());
__native_PrepareFunctionForOptimization(test_basic_optimization);
assert_test_basic_optimization(test_basic_optimization());
assert_test_basic_optimization(test_basic_optimization());
__native_OptimizeMaglevOnNextCall(test_basic_optimization);
assert_test_basic_optimization(test_basic_optimization());
assertOptimized(test_basic_optimization);
assertMaglevved(test_basic_optimization);
assert_test_basic_optimization(test_basic_optimization());
__native_OptimizeFunctionOnNextCall(test_basic_optimization);
assert_test_basic_optimization(test_basic_optimization());
assertOptimized(test_basic_optimization);
assert_test_basic_optimization(test_basic_optimization());
}

run();
