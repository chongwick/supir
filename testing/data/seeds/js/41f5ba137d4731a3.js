function test(g) {
  return g.next();
}
__native_PrepareFunctionForOptimization(test);

let generatorObject;
function* myGen() {
  // This throws (because the generator already running) and catches the error.
  assertThrows(() => test(generatorObject), TypeError);
  yield 1;
}

// Warmup:
generatorObject = myGen();
// This first next() will start the generator, which calls test on itself
let res = generatorObject.next();
assertEquals(1, res.value);
assertEquals(false, res.done);

// Optimization:
generatorObject = myGen();
__native_OptimizeMaglevOnNextCall(test);

// Inside it calls test which will optimize and immediately deopt.
res = generatorObject.next();

assertEquals(1, res.value);
assertEquals(false, res.done);
assertUnoptimized(test);
