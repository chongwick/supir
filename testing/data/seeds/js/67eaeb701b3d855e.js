function divByPow2(x) {
  return x / 8.98846567431158e+307; // 2^1023
}

__native_PrepareFunctionForOptimization(divByPow2);
for (let i = 0; i < 100; i++) divByPow2(2.0);
__native_OptimizeFunctionOnNextCall(divByPow2);

let optimized = divByPow2(2.0);
let expected = 2.0 / 8.98846567431158e+307;

assertEquals(expected, optimized);
