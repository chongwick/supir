(function() {
  function foo(x) {
    x.a = 1;
    x.a;
  }
  __native_PrepareFunctionForOptimization(foo);
  foo({});
  __native_OptimizeMaglevOnNextCall(foo);
  foo({});
  assertMaglevved(foo);
})();
