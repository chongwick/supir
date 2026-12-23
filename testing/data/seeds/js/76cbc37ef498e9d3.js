for (let i = 0; i < 5; i++) {
  async function* func(arg) {
    try {
      for (let j = 0; j < 1; j++) {
        if (i == 4)
          __native_OptimizeOsr();
        yield* SharedArrayBuffer;
      }
    } catch (e) { }
    for (let j = 0; j < 1; j++) {
      arg %= 0;
    }
  }
    __native_PrepareFunctionForOptimization(func);
  k = func();
  k.next();
}
