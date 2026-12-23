let keep_alive = [];

function test_variable_proxy_eval() {
  var foo = function () {};
  (function inner_test() {
    eval("var foo = { prototype: { set k1(x) { calls += 1; keep_alive.push(foo, foo.prototype); foo = {}} }}");
    keep_alive.push(foo, foo.prototype);
    var calls = 0;
    assertThrows(() => {
      foo.prototype.k1 = 1;
      foo.prototype.k2 = 2;
    }, TypeError);
    assertEquals(calls, 1);
    assertEquals(Object.keys(foo).length, 0);
  })();
}

function assert_test_variable_proxy_eval(foo) {}

// prettier-ignore
function run(){
assert_test_variable_proxy_eval(test_variable_proxy_eval());
__native_CompileBaseline(test_variable_proxy_eval);
assert_test_variable_proxy_eval(test_variable_proxy_eval());
__native_PrepareFunctionForOptimization(test_variable_proxy_eval);
assert_test_variable_proxy_eval(test_variable_proxy_eval());
assert_test_variable_proxy_eval(test_variable_proxy_eval());
__native_OptimizeMaglevOnNextCall(test_variable_proxy_eval);
assert_test_variable_proxy_eval(test_variable_proxy_eval());
assertOptimized(test_variable_proxy_eval);
assertMaglevved(test_variable_proxy_eval);
assert_test_variable_proxy_eval(test_variable_proxy_eval());
__native_OptimizeFunctionOnNextCall(test_variable_proxy_eval);
assert_test_variable_proxy_eval(test_variable_proxy_eval());
assertOptimized(test_variable_proxy_eval);
assert_test_variable_proxy_eval(test_variable_proxy_eval());
}

run();
