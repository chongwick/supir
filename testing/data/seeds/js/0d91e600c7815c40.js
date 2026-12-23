function* inner() {
  yield 2;
}
function* myGen() {
  yield 1;
  yield* inner();
  yield 3;
}

function test(g) {
  return g.next();
}
__native_PrepareFunctionForOptimization(test);

let generatorObject = myGen();
// Warmup:
test(generatorObject); // yields 1

// Optimization:
__native_OptimizeMaglevOnNextCall(test);
test(generatorObject); // yields 2 (delegated to inner)

let res = generatorObject.next();
assertEquals(3, res.value);
assertEquals(false, res.done);
