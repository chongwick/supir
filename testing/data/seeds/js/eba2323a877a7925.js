function foo() {
  for (let i = 0; i < 5; i++) {
    function bar(v) {
      try {
        (v ?? i).abc;
      } catch (e) {}
      return {};
    }
    bar();
    bar(bar());
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
