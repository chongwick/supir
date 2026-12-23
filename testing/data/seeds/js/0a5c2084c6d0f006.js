function main() {
  for (let i = 0; i < 5; i++) {
    __native_OptimizeOsr();
    [1, 2].sort((a, b) => i);
  }
}
__native_PrepareFunctionForOptimization(main);
main();
