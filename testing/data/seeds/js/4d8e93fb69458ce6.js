function foo(x) {
  // We need {x} to be a Word32 so that `if (x)` isn't a TaggedEqual comparison.
  x |= 0;

  switch (x) {
    case 0:
      switch (x) {
      case 0:
        return 42;
      case 1:
      case 25:
      case 54:
        __native_TurbofanStaticAssert(false);
      default:
        __native_TurbofanStaticAssert(false);
      }
      break;

    case 1:
      switch (x) {
      case 0:
        __native_TurbofanStaticAssert(false);
      case 1:
        return 17;
      case 25:
      case 54:
        __native_TurbofanStaticAssert(false);
      default:
        __native_TurbofanStaticAssert(false);
      }
      break;

    case 2:
      switch (x) {
      case 0:
      case 1:
        __native_TurbofanStaticAssert(false);
      case 2:
        return 23;
      case 25:
      case 54:
        __native_TurbofanStaticAssert(false);
      default:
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
