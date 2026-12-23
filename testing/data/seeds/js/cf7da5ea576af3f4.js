function wrap(f) {
  return f();
}

function foo(value) {
  return (value instanceof RegExp);
};

function bar() {
  let arr = wrap(() => []);
  arr.__proto__ = RegExp();
  return foo(arr);
}

__native_PrepareFunctionForOptimization(bar);
bar();
bar();
__native_OptimizeMaglevOnNextCall(bar);
assertTrue(bar());
