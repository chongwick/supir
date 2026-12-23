function foo(x, ...restfoo) {
  function bar(...restbar) {
    function baz(...restbaz) {
      const v16 = { a: x, e: restbar };
    }
    baz(restfoo);
    baz();
  }
  bar();
  bar(restfoo);
}

__native_PrepareFunctionForOptimization(foo);
foo(0, 0);

__native_OptimizeFunctionOnNextCall(foo);
foo(0, 0);
