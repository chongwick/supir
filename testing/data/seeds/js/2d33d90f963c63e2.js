function getAt() {
  for (let i = 0; i < 5; i++) {}
  return Array.prototype.at;
}

function foo(a) {
  a[0];
  return getAt().call(a);
}

__native_PrepareFunctionForOptimization(getAt);
__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo([42]));
assertEquals(undefined, foo([]));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo([42]));
assertEquals(undefined, foo([]));
