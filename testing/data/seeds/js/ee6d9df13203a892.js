function f(start, step) {
  let count = 0;
  for (let i = start; i > 0; i = i - step) {
    count++;
  }
  return count;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(10, f(1231234567890, 123123456789));
assertEquals(10, f(1231234567890, 123123456789));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(10, f(1231234567890, 123123456789));
