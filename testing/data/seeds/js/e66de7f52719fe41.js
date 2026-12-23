let generatorObject;
function* myGen() {
  __native_PrepareFunctionForOptimization(test);
  assertThrows(() => test(generatorObject), TypeError);
  yield 1;
}

function test(g) {
  let sum = 0;
  for (let x of g) sum += x;
  return sum;
}

generatorObject = myGen();
__native_PrepareFunctionForOptimization(test);
assertEquals(1, test(generatorObject));

generatorObject = myGen();
__native_OptimizeMaglevOnNextCall(test);
assertEquals(1, test(generatorObject));
assertUnoptimized(test);
