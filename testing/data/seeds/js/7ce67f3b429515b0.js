function main() {
  const v2 = Date.now();
  const v3 = /z/;
  v3.test(v2);
}

__native_PrepareFunctionForOptimization(main);
main();
__native_OptimizeFunctionOnNextCall(main);
main();
