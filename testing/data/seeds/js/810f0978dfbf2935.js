function foo(val) {
    switch (val) {
      case 5:
      case 4:
        return "aha";
      case 5:
      case 6:
        return "na'ah";
    }
}

__native_PrepareFunctionForOptimization(foo);
assertEquals("aha", foo(5));
assertEquals("na'ah", foo(6));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals("aha", foo(5));
