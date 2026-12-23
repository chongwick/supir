function f(x, y) {
  let a = x * 2;
  let b = a * 2.27;
  return [!a, !y, !b];
}

__native_PrepareFunctionForOptimization(f);
assertEquals([false, false, false], f(4, 3));
assertEquals([true, true, true], f(0, 0));
__native_OptimizeFunctionOnNextCall(f);
assertEquals([false, false, false], f(4, 3));
assertEquals([true, true, true], f(0, 0));
assertOptimized(f);
