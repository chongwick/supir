function simple_throw(n) {
  let acc = 0;
  try {
    for (let i = 0; i < n; i++) {
      __native_AssertNotPeeled();
      if (n == 42) throw i;
      acc += i;
    }
  } catch (e) { print(acc); return -1; }
  return acc;
}
__native_PrepareFunctionForOptimization(simple_throw);
simple_throw(20);
simple_throw(42);
__native_OptimizeFunctionOnNextCall(simple_throw);
simple_throw(42);
assertOptimized(simple_throw);
