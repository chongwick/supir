function foo(x) {
  // We need {x} to be a Word32 so that `if (x)` isn't a TaggedEqual comparison.
  x |= 0;

  if (x) {
    switch (x) {
      case 0:
          __native_TurbofanStaticAssert(false);
      case 1:
      case 25:
      case 54:
      default:
        return 42;
    }
  } else {
    switch (x) {
      case 0:
        return 17;
      case 1:
      case 25:
      case 54:
          __native_TurbofanStaticAssert(false);
      default:
          __native_TurbofanStaticAssert(false);
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(17, foo(0));
assertEquals(42, foo(1));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(17, foo(0));
assertEquals(42, foo(1));
