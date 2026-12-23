function foo(x) {
  if (x < 0) return 0;
  let a = (x % 7) | 0;
  let b = (x % 8) | 0;
  return b;
}

__native_PrepareFunctionForOptimization(foo);
for (let i = 0; i < 20; i++) {
  foo(i);
}
__native_OptimizeFunctionOnNextCall(foo);
foo(0);

assertEquals(0, foo(8));
