function main() {
  for (let i = 0; i < 5; i++) {
    const v0 = [];
    function f1() {
      return f1;
    }
    Math.max(f1);
    v0.sort(f1);
    __native_OptimizeOsr();
  }
}
__native_PrepareFunctionForOptimization(main);
main();
