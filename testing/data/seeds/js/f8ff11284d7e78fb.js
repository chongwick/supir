function bar(a, x) {
  a += 0.1;
  try {
    if (x) { throw "throwing"; }
    if (((a * 2) | 0) != ((a + a) | 0)) {
      throw "blah";
    }
    if (((a / -1) | 0) != (-a | 0)) {
      throw "bleh";
    }
  } catch (e) {
    return 17;
  }
  return 42;
}

// Making sure that the catch handler in bar can be reached (otherwise Maglev
// would just skip it and do a LazyDeoptOnThrow).
__native_PrepareFunctionForOptimization(bar);
assertEquals(17, bar(1.5, 1));

function foo(a) {
  // Passing `0` as `x` which will allow Maglev to eliminate `if (x)`, thus
  // making the catch block unreachable (but Maglev won't realize this).
  return bar(a, 0);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo(1.2));
assertEquals(42, foo(1.2));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo(1.2));
