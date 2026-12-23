function foo(a, b) {
  var val;
  assertEquals(undefined, val);
  try {
    Object.defineProperty(  {
      get: function () {
        val = this;
      }
    });
  } catch (e) {}

  (function () {
    1[1] = b;
    typeof a;
  })();
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
