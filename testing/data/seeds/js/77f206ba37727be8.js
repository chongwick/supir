function foo() {
  let caught = 0;
  try {
    [].forEach(undefined);
  } catch (e) {
    caught += 2;
  }
  try {
    [].forEach(undefined);
  } catch (e) {
    caught += 40;
  }
  return caught;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo());
assertEquals(42, foo());
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(42, foo());
