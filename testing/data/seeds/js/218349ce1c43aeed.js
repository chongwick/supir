(function() {
  function foo(a, o) {
    return a.every(x => x === o.x);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo([3, 3, 3], {x:3}));
  assertFalse(foo([3, 3, 2], {x:3}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo([3, 3, 3], {x:3}));
  assertFalse(foo([3, 3, 2], {x:3}));

  // Packed
  // Non-extensible array
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.preventExtensions(['3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.preventExtensions(['3', '3', '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.preventExtensions(['3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.preventExtensions(['3', '3', '2']), {x:'3'}));

  // Sealed array
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.seal(['3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.seal(['3', '3', '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.seal(['3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.seal(['3', '3', '2']), {x:'3'}));

  // Frozen array
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.freeze(['3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.freeze(['3', '3', '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.freeze(['3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.freeze(['3', '3', '2']), {x:'3'}));

  // Holey
  // Non-extensible array
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.preventExtensions([, '3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.preventExtensions([, '3', '3', '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.preventExtensions([, '3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.preventExtensions([, '3', '3', '2']), {x:'3'}));

  // Sealed array
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.seal([, '3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.seal([, '3', '3', '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.seal([, '3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.seal([, '3', '3', '2']), {x:'3'}));

  // Frozen array
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(Object.freeze([, '3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.freeze([, '3', '3', '2']), {x:'3'}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(Object.freeze([, '3', '3', '3']), {x:'3'}));
  assertFalse(foo(Object.freeze([, '3', '3', '2']), {x:'3'}));
})();
