function foo(b, a) {
  switch (b) {
    case 1:
      let x = 10;
      let val = a & 0xF;
      if (val <= 16) {
        return 0;
      }
      // Fallthrough
    case 2:
      return x;
  }
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo(1, 1));
assertThrows(() => foo(2, 1), ReferenceError,
             "Cannot access 'x' before initialization");

__native_OptimizeFunctionOnNextCall(foo);
assertThrows(() => foo(2, 1), ReferenceError,
             "Cannot access 'x' before initialization");
