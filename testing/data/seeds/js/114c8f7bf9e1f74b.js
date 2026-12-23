function foo(arr) {
  var it = arr.values();
  it.next();
  arr.push(42);
  return it.next().done;
}
__native_PrepareFunctionForOptimization(foo);
assertTrue(foo([]));
assertTrue(foo([]));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo([]));
