function test_preserve_descriptor() {
  function test_function() {}
  Object.defineProperty(test_function.prototype, "prop_with_desc", {
    configurable: false,
    writable: true,
  });

  test_function.prototype.x = 1;
  test_function.prototype.prop_with_desc = 2;

  return new test_function();
}

// Keep the objects and their maps alive throughout the test so that GC
// doesn't collect them, which would trigger a lazy deopt.
let keep_alive = [];

function assert_test_preserve_descriptor(obj) {
  keep_alive.push(obj);
  assertEquals(obj.x, 1);
  assertEquals(obj.prop_with_desc, 2);
  let desc = Object.getOwnPropertyDescriptor(obj.__proto__, "prop_with_desc");
  assertEquals(desc.writable, true);
  assertEquals(desc.configurable, false);
}

// prettier-ignore
function run(){
assert_test_preserve_descriptor(test_preserve_descriptor());
__native_CompileBaseline(test_preserve_descriptor);
assert_test_preserve_descriptor(test_preserve_descriptor());
__native_PrepareFunctionForOptimization(test_preserve_descriptor);
assert_test_preserve_descriptor(test_preserve_descriptor());
assert_test_preserve_descriptor(test_preserve_descriptor());
__native_OptimizeMaglevOnNextCall(test_preserve_descriptor);
assert_test_preserve_descriptor(test_preserve_descriptor());
assertOptimized(test_preserve_descriptor);
assertMaglevved(test_preserve_descriptor);
assert_test_preserve_descriptor(test_preserve_descriptor());
__native_OptimizeFunctionOnNextCall(test_preserve_descriptor);
assert_test_preserve_descriptor(test_preserve_descriptor());
assertOptimized(test_preserve_descriptor);
assert_test_preserve_descriptor(test_preserve_descriptor());
}

run();
