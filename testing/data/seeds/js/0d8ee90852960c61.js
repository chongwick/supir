(() => {
  function f(u) {
    for (var j = 0; j < 20; ++j) {
      print('' + u.codePointAt());
    }
  };
  __native_PrepareFunctionForOptimization(f);
  f("test");
  f("foo");
  __native_OptimizeFunctionOnNextCall(f);
  f("");
})();
