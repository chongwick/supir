function test(g) {
  return g.next();
}
__native_PrepareFunctionForOptimization(test);

function* myGen() {}
let generatorObject = myGen();
test(generatorObject);

let fake = { next: generatorObject.next };

__native_OptimizeMaglevOnNextCall(test);
assertThrows(() => test(fake), TypeError);
assertUnoptimized(test);
