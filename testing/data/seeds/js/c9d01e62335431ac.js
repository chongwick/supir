function bar() {}
__native_NeverOptimizeFunction(bar);

function foo() {
  const arr = [/*hole*/, 1.5, 2.5, 3.5];
  let x = arr[0];

  try {
    bar(x);
    x -= 0;
    x.n();
  } catch (e) {}

  return x;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo());
assertEquals(NaN, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo());
