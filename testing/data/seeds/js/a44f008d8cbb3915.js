function test() {
  for (let outer = 0; outer < 5; outer++) {
    let x = 1.1;
    let y = 4.07;
    for (let inner = 0; inner < 5; inner++) {
      // Truncating use of y
      let trunc = 1.1 >> y;
      x = y;
      y = Infinity;
    }
    global_val = x;
    __native_OptimizeOsr();
  }
}

__native_PrepareFunctionForOptimization(test);
test();
