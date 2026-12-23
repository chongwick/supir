function foo(b) {
  foo.bind();
  if (b) {
    __native_OptimizeFunctionOnNextCall(foo);
  }
  for (let i = 0; i < 10000; i++) {}
  foo instanceof foo;
}

  __native_PrepareFunctionForOptimization(foo);
foo(false);
__native_OptimizeMaglevOnNextCall(foo);
foo(true);
foo.prototype = foo;
foo(true);
