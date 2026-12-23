function foo(x) {

  function bar(x, y) {
    return [...x, y]
  }

  if (x) {
    return bar`123${x}`
  } else {
    return 42;
  }
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo(false));
assertEquals(42, foo(false));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(["123", "", 1], foo(1));
assertEquals(["123", "", 2], foo(2));
