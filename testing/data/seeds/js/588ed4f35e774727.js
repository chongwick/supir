function* inner() {
  yield "inner value 1";
  yield "inner value 2";
  return "inner done";
}

function* myGen() {
  yield "value 1";
  let res = yield* inner();
  yield res;
  return "outer done";
}

function test(g) {
  return g.next();
}
__native_PrepareFunctionForOptimization(test);

let generatorObject = myGen();

// Warmup:
let res = test(generatorObject);
assertEquals("value 1", res.value);
assertEquals(false, res.done);

// Optimization:
__native_OptimizeMaglevOnNextCall(test);
res = test(generatorObject);
assertOptimized(test);
assertEquals("inner value 1", res.value);
assertEquals(false, res.done);

res = test(generatorObject);
assertOptimized(test);
assertEquals("inner value 2", res.value);
assertEquals(false, res.done);

// Yields the result of yield* evaluation
res = test(generatorObject);
assertOptimized(test);
assertEquals("inner done", res.value);
assertEquals(false, res.done);

// Finishes the outer generator
res = test(generatorObject);
assertOptimized(test);
assertEquals("outer done", res.value);
assertEquals(true, res.done);
