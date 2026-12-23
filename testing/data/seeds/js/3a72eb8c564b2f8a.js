function* gen() {
  yield 1;
}

function* outer() {
  yield* gen();
}

function test() {
  for (let obj of outer()) {
  }
}

__native_PrepareFunctionForOptimization(outer);
test();
test();
__native_OptimizeFunctionOnNextCall(outer);
test();
