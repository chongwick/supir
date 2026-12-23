function foo() {
  for (let i = 0; i < 5; i++) {
    const o = {};
    o.x = i;
    ({
      "f": i,
    } = "c");
    function bar() {}
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
