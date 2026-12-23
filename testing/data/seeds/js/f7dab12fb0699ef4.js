function cmp(a, b) {
  for (let i = 0; i < 5; i++);
  return a.localeCompare(b);
}

function foo(a, b) { return cmp(a, b); }

__native_PrepareFunctionForOptimization(cmp);
__native_PrepareFunctionForOptimization(foo);

assertEquals(0, foo("a", "a"));
assertTrue(foo("a", "b") < 0);
assertTrue(foo("b", "a") > 0);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo("a", "a"));
assertTrue(foo("a", "b") < 0);
assertOptimized(foo);
