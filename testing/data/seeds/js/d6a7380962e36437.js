function buildLongBytecode(count) {
  let body = '';
  for (let i = 0; i < count; ++i) body += `sum += ${i};`;
  return Function(`return function long(sum) { ${body} return sum; };`)();
}

const long = buildLongBytecode(12000);
__native_PrepareFunctionForOptimization(long);
const expected = long(0);
__native_OptimizeMaglevOnNextCall(long);
assertEquals(expected, long(0));
assertOptimized(long);
