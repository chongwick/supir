function process(results, x) {
  results.push(x);
}
__native_NeverOptimizeFunction(process);

function testForOfTypedArray(iterable) {
  let results = [];
  for (var i of iterable) {
    process(results, i);
  }
  return results;
}

__native_PrepareFunctionForOptimization(testForOfTypedArray);

for (let i = 0; i < 2; i++) {
  assertEquals(
    [100, 200, 44, 144, 244],
    testForOfTypedArray(new Uint8Array([100, 200, 300, 400, 500]))
  );
}

__native_OptimizeMaglevOnNextCall(testForOfTypedArray);
assertEquals(
  [1, 2, 3, 4, 5],
  testForOfTypedArray(new Uint8Array([1, 2, 3, 4, 5]))
);

assertMaglevved(testForOfTypedArray);
