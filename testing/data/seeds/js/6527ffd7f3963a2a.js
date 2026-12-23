let keep_alive = [];

function test_variable_proxy() {
  var calls = 0;
  let foo = {
    get prototype() {
      calls += 1;
      keep_alive.push(foo);
      foo = {};
      let p = { prototype: {} };
      keep_alive.push(p, p.prototype);
      return p;
    },
  };
  assertThrows(() => {
    foo.prototype.k1 = 1;
    foo.prototype.k2 = 2;
  }, TypeError);

  return [calls, foo];
}

function assert_test_variable_proxy(arr) {
  assertEquals(arr[0], 1);
  assertEquals(Object.keys(arr[1]).length, 0);
}

// prettier-ignore
function run(){
assert_test_variable_proxy(test_variable_proxy());
__native_CompileBaseline(test_variable_proxy);
assert_test_variable_proxy(test_variable_proxy());
__native_PrepareFunctionForOptimization(test_variable_proxy);
assert_test_variable_proxy(test_variable_proxy());
assert_test_variable_proxy(test_variable_proxy());
__native_OptimizeMaglevOnNextCall(test_variable_proxy);
assert_test_variable_proxy(test_variable_proxy());
assertOptimized(test_variable_proxy);
assertMaglevved(test_variable_proxy);
assert_test_variable_proxy(test_variable_proxy());
__native_OptimizeFunctionOnNextCall(test_variable_proxy);
assert_test_variable_proxy(test_variable_proxy());
assertOptimized(test_variable_proxy);
assert_test_variable_proxy(test_variable_proxy());
}

run();
