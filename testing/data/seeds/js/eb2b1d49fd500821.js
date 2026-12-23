function bar(iterator) {
  for (const entry of iterator) {}
}

__native_NeverOptimizeFunction(bar);

function foo(a) {
  const iterator = a.values();
  bar(iterator);
  return iterator.next().done;
}

const a = [1, 2, 3];
__native_PrepareFunctionForOptimization(foo);
assertTrue(foo(a));
assertTrue(foo(a));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(a));
