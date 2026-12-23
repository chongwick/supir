const max = Math.max;
let limit;

function foo(x) {
  const empty = [];
  let i = 0;
  for (; i < limit; i++) {
  }
  return max(x, i, ...empty);
}

assertEquals(NaN, foo());
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo());
