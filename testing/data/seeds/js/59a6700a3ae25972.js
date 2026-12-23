function* myGen() {
  yield 1;
  yield 2;
  __native_DeoptimizeFunction(test);
  yield 3;
}

function test(g) {
  return g.next();
}
__native_PrepareFunctionForOptimization(test);

let generatorObject = myGen();

// Warmup:
let res = test(generatorObject); // yields 1
assertEquals(1, res.value);
assertEquals(false, res.done);

// Optimization:
__native_OptimizeMaglevOnNextCall(test);
res = test(generatorObject); // yields 2
assertEquals(2, res.value);
assertEquals(false, res.done);

res = test(generatorObject); // Deopts test and yields 3
assertUnoptimized(test);
assertEquals(3, res.value);
assertEquals(false, res.done);
