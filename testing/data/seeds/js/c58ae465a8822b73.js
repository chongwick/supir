function main() {
  for (let b = 0; b < 20; b++) {
    Math.abs(Math.max(b, -16)) - b;
  }
}

__native_PrepareFunctionForOptimization(main);
main();
__native_OptimizeFunctionOnNextCall(main);
main();
