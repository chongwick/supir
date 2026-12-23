const v2 = new Uint8ClampedArray([1, 2, 3, 4, 5]);
function f3() {
  v2[2] = v2;
}

__native_PrepareFunctionForOptimization(f3);
f3();
assertEquals(0, v2[2]);

v2[2] = 3;
__native_OptimizeFunctionOnNextCall(f3);
f3();
assertEquals(0, v2[2]);
