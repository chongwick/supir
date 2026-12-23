function foo(...v) {
  function bar() {
    return arguments.length;
  }
  Array.prototype.splice.apply(v, v);
  Array.prototype.splice.apply(v, v);
  return bar(...v);
}
__native_PrepareFunctionForOptimization(foo);
assertEquals(3, foo(1, 2, 3, 4));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(3, foo(1, 2, 3, 4));
assertEquals(3, foo(1, 2, 3, 4));
