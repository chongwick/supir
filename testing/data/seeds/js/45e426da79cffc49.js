function bar(x) { return x % 2; }
bar(0.1);

// Check that the Word32->Float64 conversion works properly.
(function() {
  function foo(x) {
    // The NumberEqual identifies 0 and -0.
    return bar(x | -1) == 4294967295;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(1));
  assertFalse(foo(0));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(1));
  assertFalse(foo(0));
})();

// Check that the Word32->Word32 conversion works properly.
(function() {
  function makeFoo(y) {
    return function foo(x) {
      return bar(x | -1) == y;
    }
  }
  makeFoo(0);  // Defeat the function context specialization.
  const foo = makeFoo(1);

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(1));
  assertFalse(foo(0));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(1));
  assertFalse(foo(0));
})();
