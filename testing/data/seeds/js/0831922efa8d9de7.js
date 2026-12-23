function* myGen() {
  return 42;
}

function test(g) {
  let sum = 0;
  for (let x of g) sum += x;
  return sum;
}
__native_PrepareFunctionForOptimization(test);

assertEquals(0, test(myGen()));
assertEquals(0, test(myGen()));

__native_OptimizeMaglevOnNextCall(test);
assertEquals(0, test(myGen()));
assertOptimized(test);
