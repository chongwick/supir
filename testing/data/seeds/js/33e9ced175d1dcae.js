function foo(arg) {
  try {
    Object.prototype.valueOf.apply(arg, arguments);
  } catch (e) {
    return 42;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(this);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo());
