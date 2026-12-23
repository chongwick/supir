let values = [];

function reset() {
  values = [];
}
function mapper(value, ix, thisArg) {
  values.push(value);
  thisArg.length = 2;
}
__native_PrepareFunctionForOptimization(mapper);

function testForEach() {
  reset();
  [1, 2, 3].forEach(mapper);
  assertEquals([1, 2], values);
}
__native_PrepareFunctionForOptimization(testForEach);

testForEach();

__native_OptimizeFunctionOnNextCall(testForEach);
testForEach();

function testMap() {
  reset();
  [1, 2, 3].map(mapper);
  assertEquals([1, 2], values);
}
__native_PrepareFunctionForOptimization(testMap);

testMap();

__native_OptimizeFunctionOnNextCall(testMap);
testMap();
