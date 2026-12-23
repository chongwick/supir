function foo() {
  const arr = new Array(65526);
  function* bar() {}
  const f = bar.constructor.apply(null, arr);
  f();
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
