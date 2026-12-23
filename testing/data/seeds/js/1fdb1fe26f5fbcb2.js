const d = new Date(2024, 5, 15, 10, 30, 45);

function getField(date) {
  // Big enough that `getField` is lazily inlined, so the getFullYear call is
  // reduced post-inline by the optimizer rather than at build time.
  for (let i = 0; i < 5; i++);
  return date.getFullYear();
}

function foo(date) { return getField(date); }

__native_PrepareFunctionForOptimization(getField);
__native_PrepareFunctionForOptimization(foo);

assertEquals(2024, foo(d));
assertEquals(2024, foo(d));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(2024, foo(d));
assertOptimized(foo);
