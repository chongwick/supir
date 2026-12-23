function selectUnary(which) {
  if (which === 0) return Math.trunc;
  if (which === 1) return Math.abs;
  return x => x;
}

function selectBinary(which) {
  if (which === 0) return Math.imul;
  if (which === 1) return Object.is;
  return (x, y) => x + y;
}

function callUnary(fn, x) {
  return fn(x);
}

function callBinary(fn, x, y) {
  return fn(x, y);
}

function testPostInliningBuiltins(which, a, b) {
  const u = selectUnary(which);
  const bin = selectBinary(which);
  return [
    callUnary(u, a + b),
    callUnary(u, -0.0),
    callBinary(bin, a | 0, b | 0),
  ];
}

__native_PrepareFunctionForOptimization(selectUnary);
__native_PrepareFunctionForOptimization(selectBinary);
__native_PrepareFunctionForOptimization(callUnary);
__native_PrepareFunctionForOptimization(callBinary);
__native_PrepareFunctionForOptimization(testPostInliningBuiltins);

for (let i = 0; i < 5; ++i) {
  assertEquals([3, -0.0, 2], testPostInliningBuiltins(0, 1.25, 2.5));
  assertEquals([3.75, 0.0, false], testPostInliningBuiltins(1, -1.25, -2.5));
  assertEquals([3.75, -0.0, 3], testPostInliningBuiltins(2, 1.25, 2.5));
}

__native_OptimizeFunctionOnNextCall(testPostInliningBuiltins);
assertEquals([3, -0.0, 2], testPostInliningBuiltins(0, 1.25, 2.5));
assertEquals([-3, -0.0, 2], testPostInliningBuiltins(0, -1.25, -2.5));
assertEquals([1, -0.0, -2], testPostInliningBuiltins(0, -1.25, 2.5));
assertEquals([3.75, 0.0, false], testPostInliningBuiltins(1, -1.25, -2.5));
assertEquals([0.0, 0.0, true], testPostInliningBuiltins(1, -0.0, 0.0));
assertEquals([3.75, -0.0, 3], testPostInliningBuiltins(2, 1.25, 2.5));
