(function() {
  function foo(a, o) {
    return a.some(x => x === o.x);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo([1, 2, 3], {x:3}));
  assertFalse(foo([0, 1, 2], {x:3}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo([1, 2, 3], {x:3}));
  assertFalse(foo([0, 1, 2], {x:3}));

  // Packed
  // Non-extensible
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.preventExtensions([1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.preventExtensions([0, 1, '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.preventExtensions([1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.preventExtensions([0, 1, '2']), {x:'3'}));

  // Sealed
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.seal([1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.seal([0, 1, '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.seal([1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.seal([0, 1, '2']), {x:'3'}));

  // Frozen
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.freeze([1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.freeze([0, 1, '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.freeze([1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.freeze([0, 1, '2']), {x:'3'}));

  // Holey
  // Non-extensible
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.preventExtensions([, 1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.preventExtensions([, 0, 1, '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.preventExtensions([, 1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.preventExtensions([, 0, 1, '2']), {x:'3'}));

  // Sealed
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.seal([, 1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.seal([, 0, 1, '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.seal([, 1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.seal([, 0, 1, '2']), {x:'3'}));

  // Frozen
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.freeze([, 1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.freeze([, 0, 1, '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.freeze([, 1, 2, '3']), {x:'3'}));
  assertFalse(foo(Object.freeze([, 0, 1, '2']), {x:'3'}));
})();
