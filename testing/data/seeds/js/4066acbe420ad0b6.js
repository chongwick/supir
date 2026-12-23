const d = new Date(2024, 5, 15, 10, 30, 45);

function getField(date) {
  // Big enough that `getField` is lazily inlined, so the getSeconds call is
  // reduced post-inline by the optimizer rather than at build time.
  for (let i = 0; i < 5; i++);
  return date.getSeconds();
}

function foo(date) { return getField(date); }

__native_PrepareFunctionForOptimization(getField);
__native_PrepareFunctionForOptimization(foo);

assertEquals(45, foo(d));
assertEquals(45, foo(d));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(45, foo(d));
assertOptimized(foo);
