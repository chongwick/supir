function test() {
  for (let i = 0; i < 5; i++) {
    ~i;
    function f() {}
    i = 0x7fffffff;
  }
}
__native_PrepareFunctionForOptimization(test);
test();
__native_OptimizeMaglevOnNextCall(test);
test();
