function* myGen() {
  yield 1;
  throw new Error("Boom");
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
assertThrows(() => test(generatorObject), Error, "Boom");

// Test that the generator is properly closed
res = test(generatorObject);
assertEquals(undefined, res.value);
assertEquals(true, res.done);
