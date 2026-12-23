function f0() {
  return f0;
}

function test() {
  for (let v1 = 0; v1 < 5; v1++) {
    for (const v2 in f0) {
      v1[v2]();
    }
    const v4 = __native_OptimizeOsr();
  }
}
__native_PrepareFunctionForOptimization(test);
test();
