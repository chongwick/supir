function* myGen() {
  yield 1;
  yield 2;
  return { answer: 42 };
}

function test(g) {
  return g.next();
}
__native_PrepareFunctionForOptimization(test);

let generatorObject = myGen();

// Warmup:
let res = test(generatorObject);
assertEquals(1, res.value);
assertEquals(false, res.done);

// Optimization:
__native_OptimizeMaglevOnNextCall(test);
res = test(generatorObject);
assertOptimized(test);
assertEquals(2, res.value);
assertEquals(false, res.done);

// The generator finishes; next() returns the value
// the generator returned.
res = test(generatorObject);
assertOptimized(test);
assertEquals(42, res.value.answer);
assertEquals(true, res.done);

// Calling next() on an already closed generator
res = test(generatorObject);
assertOptimized(test);
assertEquals(undefined, res.value);
assertEquals(true, res.done);
