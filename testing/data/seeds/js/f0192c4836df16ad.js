function test_global_proxy() {
  function test(){}

  test.prototype.f1 = function () { return "OK"};
  test.prototype.f2 = function () {};


  globalThis.__proto__ = test.prototype;
  return globalThis.f1();
}

function assert_test_global_proxy(status) {
  assertEquals(status, "OK");
}

// prettier-ignore
function run(){
  assert_test_global_proxy(test_global_proxy());
  __native_CompileBaseline(test_global_proxy);
  assert_test_global_proxy(test_global_proxy());
  __native_PrepareFunctionForOptimization(test_global_proxy);
  assert_test_global_proxy(test_global_proxy());
  assert_test_global_proxy(test_global_proxy());
  __native_OptimizeMaglevOnNextCall(test_global_proxy);
  assert_test_global_proxy(test_global_proxy());
  assertOptimized(test_global_proxy);
  assertMaglevved(test_global_proxy);
  assert_test_global_proxy(test_global_proxy());
  __native_OptimizeFunctionOnNextCall(test_global_proxy);
  assert_test_global_proxy(test_global_proxy());
  assertOptimized(test_global_proxy);
  assert_test_global_proxy(test_global_proxy());
}

run();
