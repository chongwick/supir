function foo(obj) {
  [undefined].forEach((elem) => assertEquals(undefined, elem));
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
