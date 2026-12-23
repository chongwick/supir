let count = 0;
function g() {
  count++;
}

__native_PrepareFunctionForOptimization(g);
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeMaglevOnNextCall(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
assertEquals(4, count);
