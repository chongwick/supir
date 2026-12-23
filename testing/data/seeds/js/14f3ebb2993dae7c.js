const values = new Float64Array([
  2 ** 62 - 512, 2 ** 62, 2 ** 62 + 1024, 2 ** 63 - 1024, 2 ** 63,
  2 ** 64 + 4096, -(2 ** 62) + 512, -(2 ** 62), -(2 ** 62) - 1024,
  -(2 ** 62) - 2048, -(2 ** 63), -(2 ** 63) - 4096, 1e300, -1e300, Infinity,
  -Infinity, NaN
]);
const expected = [
  -512, 0, 1024, -1024, 0, 4096, 512, 0, -1024, -2048, 0, -4096, 0, 0, 0, 0, 0
];

function truncate(array, i) {
  return array[i] | 0;
}

__native_PrepareFunctionForOptimization(truncate);
assertEquals(-512, truncate(values, 0));
__native_OptimizeFunctionOnNextCall(truncate);
for (let i = 0; i < values.length; i++) {
  assertEquals(expected[i], truncate(values, i));
}
assertOptimized(truncate);
