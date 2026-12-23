var global_value = 42;

function f() {
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    if (i == 5) __native_OptimizeOsr();
    sum += i;
  }
  return sum + global_value;
}
__native_PrepareFunctionForOptimization(f);

assertEquals(87, f());
assertTrue(
    (__native_GetOptimizationStatus(f) &
     (V8OptimizationStatus.kMarkedForMaglevOptimization |
      V8OptimizationStatus.kMarkedForConcurrentMaglevOptimization)) !== 0);
