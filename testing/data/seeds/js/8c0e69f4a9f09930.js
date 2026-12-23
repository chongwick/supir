function TestMapConstructorEntrySideEffect(ctor) {
  const originalPrototypeSet = ctor.prototype.set;
  const k1 = {};
  const k2 = {};
  let callCount = 0;
  const input = [
    Object.defineProperty([, 1], "0", {
      get() {
        // Verify continuation retains original set function
        ctor.prototype.set = () => {
          callCount++;
        };
        return k1;
      }
    }),
    [k2, 2]
  ];
  const col = new ctor(input);

  assertEquals(0, callCount);
  if ('size' in col) assertEquals(2, col.size);
  assertTrue(col.has(k1));
  assertTrue(col.has(k2));

  const col2 = new ctor(input);

  assertEquals(2, callCount);
  if ('size' in col) assertEquals(0, col2.size);
  assertFalse(col2.has(k1));
  assertFalse(col2.has(k2));

  ctor.prototype.set = originalPrototypeSet;
}

// Forbid inlining these helper functions to avoid deopt surprises.
__native_NeverOptimizeFunction(assertEquals);
__native_NeverOptimizeFunction(assertFalse);
__native_NeverOptimizeFunction(assertTrue);

__native_PrepareFunctionForOptimization(TestMapConstructorEntrySideEffect);
TestMapConstructorEntrySideEffect(Map);
TestMapConstructorEntrySideEffect(Map);
TestMapConstructorEntrySideEffect(Map);
__native_OptimizeFunctionOnNextCall(TestMapConstructorEntrySideEffect);
TestMapConstructorEntrySideEffect(Map);
assertOptimized(TestMapConstructorEntrySideEffect);

// This call would deopt
TestMapConstructorEntrySideEffect(WeakMap);

__native_PrepareFunctionForOptimization(TestMapConstructorEntrySideEffect);
TestMapConstructorEntrySideEffect(WeakMap);
TestMapConstructorEntrySideEffect(WeakMap);
__native_OptimizeFunctionOnNextCall(TestMapConstructorEntrySideEffect);
TestMapConstructorEntrySideEffect(WeakMap);
assertOptimized(TestMapConstructorEntrySideEffect);
