function test() {
  __native_OptimizeOsr();
  for (let i = 0; i < 5; i++) {
    const x = i & i;
    i = 0x80000000;
    function foo() {}
    try { Int16Array.apply(); } catch (e) {}
    new Int16Array(0x80000000, x);
  }
}
__native_PrepareFunctionForOptimization(test);
test();
