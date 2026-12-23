function test(x) {
  return 1 + Math.sin(x);
}

function testConcurrent(x) {
  return 1 + Math.cos(x);
}

__native_PrepareFunctionForOptimization(test);
test(0.5);
test(0.6);
__native_OptimizeFunctionOnNextCall(test);
for (var i = 0; i < 100; ++i) {
  test(0.7);
}

__native_PrepareFunctionForOptimization(testConcurrent);
testConcurrent(0.5);
testConcurrent(0.6);
__native_DisableOptimizationFinalization();
__native_OptimizeFunctionOnNextCall(testConcurrent, 'concurrent');
for (var i = 0; i < 100; ++i) {
  testConcurrent(0.7);
}

__native_FinalizeOptimization();
__native_GetOptimizationStatus(testConcurrent);

gc();
