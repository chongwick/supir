function* myGen() {
  return 42;
}

function test(g) {
  return g.next();
}
__native_PrepareFunctionForOptimization(test);

// Warmup:
let generatorObject1 = myGen();
let res = test(generatorObject1);
assertEquals(42, res.value);
assertEquals(true, res.done);

// Optimization:
__native_OptimizeMaglevOnNextCall(test);

let generatorObject2 = myGen();
res = test(generatorObject2);
assertOptimized(test);
assertEquals(42, res.value);
assertEquals(true, res.done);

// Calling next again on the closed generator
res = test(generatorObject2);
assertOptimized(test);
assertEquals(undefined, res.value);
assertEquals(true, res.done);
