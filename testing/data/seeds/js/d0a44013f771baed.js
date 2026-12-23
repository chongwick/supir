(function() {
  function foo(a, o) {
    return a.findIndex(x => x === o.x);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(2, foo([1, 2, 3], {x:3}));
  assertEquals(-1, foo([0, 1, 2], {x:3}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(2, foo([1, 2, 3], {x:3}));
  assertEquals(-1, foo([0, 1, 2], {x:3}));

  // Packed
  // Non-extensible
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(2, foo(Object.preventExtensions(['1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.preventExtensions(['0', 1, 2]), {x:3}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(2, foo(Object.preventExtensions(['1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.preventExtensions(['0', 1, 2]), {x:3}));

  // Sealed
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(2, foo(Object.seal(['1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.seal(['0', 1, 2]), {x:3}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(2, foo(Object.seal(['1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.seal(['0', 1, 2]), {x:3}));

  // Frozen
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(2, foo(Object.freeze(['1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.freeze(['0', 1, 2]), {x:3}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(2, foo(Object.freeze(['1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.freeze(['0', 1, 2]), {x:3}));

  // Holey
  // Non-extensible
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(3, foo(Object.preventExtensions([, '1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.preventExtensions([, '0', 1, 2]), {x:3}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(3, foo(Object.preventExtensions([, '1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.preventExtensions([, '0', 1, 2]), {x:3}));

  // Sealed
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(3, foo(Object.seal([, '1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.seal([, '0', 1, 2]), {x:3}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(3, foo(Object.seal([, '1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.seal([, '0', 1, 2]), {x:3}));

  // Frozen
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(3, foo(Object.freeze([, '1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.freeze([, '0', 1, 2]), {x:3}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(3, foo(Object.freeze([, '1', 2, 3]), {x:3}));
  assertEquals(-1, foo(Object.freeze([, '0', 1, 2]), {x:3}));
})();
