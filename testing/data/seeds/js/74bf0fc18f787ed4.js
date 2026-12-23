var foo = (function () {
  var y = 0;
  return function foo(x) {
    // Needs to be an external array.
    var a = new Float64Array(32);
    a[0] = 42;
    y = x + 0.1;  // This has to allocate.
    return a[0];
  }
})();

__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
foo(1);
// Try to force a GC during allocation in above marked line.
for (var i = 0; i < 20; ++i) {
  __native_SetAllocationTimeout(i, i, false);
  assertEquals(42, foo(2));
}
