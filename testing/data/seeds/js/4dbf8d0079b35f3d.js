function foo() {
  for (let i = 0; i < 5; i++) {
    ~i;
    function bar() {}
    i = 0x7fffffff;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
