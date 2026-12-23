const a = [1];
a[3296295157] = 2;

function foo() {
  let [x] = a;
  return x;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo());
assertEquals(1, foo());

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(1, foo());
assertTrue(isOptimized(foo));
