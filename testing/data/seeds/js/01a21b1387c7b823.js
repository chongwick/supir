(function ArrayIteratorMonkeyPatched() {
  let iterationCount = 0;
  const oldIterator = Array.prototype[Symbol.iterator];
  Array.prototype[Symbol.iterator] =
      function () { ++iterationCount; return oldIterator.call(this); };

  class A {}
  class B extends A {}
  class C extends B {}

  __native_PrepareFunctionForOptimization(C);
  new C();
  __native_OptimizeFunctionOnNextCall(C);

  // C default ctor doing "...args" and B default ctor doing "...args"
  // do *not* use the iterator.
  assertEquals(0, iterationCount);

  new C();

  // C default ctor doing "...args" and B default ctor doing "...args"
  // do *not* use the iterator.
  assertEquals(0, iterationCount);
  assertOptimized(C);  // No deopt.

  Array.prototype[Symbol.iterator] = oldIterator;
})();
