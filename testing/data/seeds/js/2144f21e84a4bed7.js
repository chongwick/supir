function foo() {
  var a = [1, 2.3, /*hole*/, 4.2];
  __native__DeoptimizeNow();
  return a[2];
}
__native_PrepareFunctionForOptimization(foo);
assertSame(undefined, foo());
assertSame(undefined, foo());
__native_OptimizeFunctionOnNextCall(foo)
assertSame(undefined, foo());
