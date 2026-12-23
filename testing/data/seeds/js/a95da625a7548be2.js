function test_setter_chain() {
  const key = "setter_prop_" + Math.random();
  let setterCalled = false;

  Object.defineProperty(Object.prototype, key, {
    set: function (val) {
      setterCalled = true;
    },
    get: function () {
      return "getter";
    },
    configurable: true,
  });

  function F() {}

  F.prototype[key] = "override";
  F.prototype.b = 2;

  // Cleanup
  delete Object.prototype[key];

  return { F, key, setterCalled };
}

function assert_test_setter_chain(result) {
  const { F, key, setterCalled } = result;

  // Assignment should call the setter.
  assertTrue(setterCalled, "Setter on prototype chain should be called");

  // F.prototype should NOT have own property 'key'.
  assertFalse(
    Object.hasOwn(F.prototype, key),
    "Should not have own property shadowing setter",
  );
  assertEquals(2, F.prototype.b);
}

// Run test
// prettier-ignore
function run(){
assert_test_setter_chain(test_setter_chain());
__native_CompileBaseline(test_setter_chain);
assert_test_setter_chain(test_setter_chain());
__native_PrepareFunctionForOptimization(test_setter_chain);
assert_test_setter_chain(test_setter_chain());
assert_test_setter_chain(test_setter_chain());
__native_OptimizeMaglevOnNextCall(test_setter_chain);
assert_test_setter_chain(test_setter_chain());
assertOptimized(test_setter_chain);
assertMaglevved(test_setter_chain);
assert_test_setter_chain(test_setter_chain());
__native_OptimizeFunctionOnNextCall(test_setter_chain);
assert_test_setter_chain(test_setter_chain());
assertOptimized(test_setter_chain);
assert_test_setter_chain(test_setter_chain());
}

run();
