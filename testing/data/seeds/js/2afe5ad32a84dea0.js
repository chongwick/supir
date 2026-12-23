function* myGen() {
  yield 1;
  __native_DeoptimizeFunction(test);
  yield 2;
}

function test(g) {
  let sum = 0;
  for (let x of g) sum += x;
  return sum;
}
__native_PrepareFunctionForOptimization(test);

assertEquals(3, test(myGen()));
assertEquals(3, test(myGen()));

__native_OptimizeMaglevOnNextCall(test);
assertEquals(3, test(myGen()));
assertUnoptimized(test);
