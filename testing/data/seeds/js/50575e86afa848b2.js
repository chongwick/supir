function foo(arg) {
  var o = {
    x: arg + 1.5,
    y: arg + 41.5,
  };
  return o.x + o.y;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo());
assertEquals(NaN, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(45, foo(1));
