function* E(b) {
  while (true) {
    for (yield* 0; b; yield* 0) {}
  }
}

__native_PrepareFunctionForOptimization(E);
__native_OptimizeFunctionOnNextCall(E);
E();
