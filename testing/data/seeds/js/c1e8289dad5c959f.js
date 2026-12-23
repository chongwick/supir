(function() {
  var a = [];

  function foo(a, i) {
    a[i] = 5.3;
  }

  __native_PrepareFunctionForOptimization(foo);
  foo(a, 1);
  foo(a, 2);
  foo(a, 3);
  __native_OptimizeFunctionOnNextCall(foo);
  a[3] = 0;
  foo(a, 3);
  assertEquals(a[3], 5.3);
  foo(a, 50000);
  // TODO(v8:11457) We don't currently support inlining element stores if there
  // is a dictionary mode prototypes on the prototype chain. Therefore, if
  // v8_dict_prototypes is enabled, the optimized code only contains a call to
  // the IC handler and doesn't get deopted.
  if (__native_IsDictPrototypesEnabled()) {
    assertOptimized(foo);
  } else {
    assertUnoptimized(foo);
  }
  assertTrue(__native_HasDictionaryElements(a));

  __native_PrepareFunctionForOptimization(foo);
  var b = [];
  foo(b, 1);
  foo(b, 2);
  // Put b in dictionary mode.
  b[10000] = 5;
  assertTrue(__native_HasDictionaryElements(b));
  foo(b, 3);
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(b, 50000);
  assertOptimized(foo);
  assertTrue(__native_HasDictionaryElements(b));

  __native_ClearFunctionFeedback(foo);
})();


(function() {
  var a = new Array(10);

  function foo2(a, i) {
    a[i] = 50;
  }

  // The KeyedStoreIC will learn GROW_MODE.
  __native_PrepareFunctionForOptimization(foo2);
  foo2(a, 10);
  foo2(a, 12);
  foo2(a, 31);
  __native_OptimizeFunctionOnNextCall(foo2);
  foo2(a, 40);

  assertOptimized(foo2);
  assertTrue(__native_HasSmiElements(a));

  // Grow a large array into large object space through the keyed store
  // without deoptimizing. Grow by 9s. If we set elements too sparsely, the
  // array will convert to dictionary mode.
  a = new Array(99999);
  assertTrue(__native_HasSmiElements(a));
  for (var i = 0; i < 263000; i += 9) {
    foo2(a, i);
  }

  // Verify that we are over 1 page in size, and foo2 remains optimized.
  // This means we've smoothly transitioned to allocating in large object
  // space.
  assertTrue(__native_HasSmiElements(a));
  assertTrue(a.length * 4 > (1024 * 1024));
  assertOptimized(foo2);

  __native_ClearFunctionFeedback(foo2);
})();
