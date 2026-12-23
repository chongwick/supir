function bar(n) {
  return n / 1.0;
}
__native_PrepareFunctionForOptimization(bar);
bar(3.5); // Collecting HeapNumber feedback in bar.

function foo(n) {
  n += 0; // Converting n to int32
  return bar(n);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo(1));
assertEquals(1, foo(1));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(1, foo(1));
