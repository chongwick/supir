function foo(x) {
  // We need {x} to be a Word32 so that `if (x)` isn't a TaggedEqual comparison.
  x |= 0;

  switch (x) {
    case 0:
      if (x) {
        __native_TurbofanStaticAssert(false);
      } else {
        return 42;
      }
      break;
    case 1:
      if (x) {
        return 17;
      } else {
        __native_TurbofanStaticAssert(false);
      }
      break;
    case 2:
      if (x) {
        return 23;
      } else {
        __native_TurbofanStaticAssert(false);
      }
      break;
  }
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo(0));
assertEquals(17, foo(1));
assertEquals(23, foo(2));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo(0));
assertEquals(17, foo(1));
assertEquals(23, foo(2));
