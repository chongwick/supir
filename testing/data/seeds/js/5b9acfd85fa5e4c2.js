function testIndexOf(arr, val, x) {
  let idx = 1000000000 + x;
  return arr.indexOf(val, idx);
}
__native_PrepareFunctionForOptimization(testIndexOf);

function testIncludes(arr, val, x) {
  let idx = 1000000000 + x;
  return arr.includes(val, idx);
}
__native_PrepareFunctionForOptimization(testIncludes);

let arr = [1, 2, 3];

testIndexOf(arr, 1, 0);
testIndexOf(arr, 1, 0);
testIncludes(arr, 1, 0);
testIncludes(arr, 1, 0);

__native_OptimizeMaglevOnNextCall(testIndexOf);
__native_OptimizeMaglevOnNextCall(testIncludes);

assertEquals(-1, testIndexOf(arr, 1, 73741824));
assertEquals(false, testIncludes(arr, 1, 73741824));
