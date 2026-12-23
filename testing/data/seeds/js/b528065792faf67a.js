function f(i, end) {
  do {
    do {
      i = end;
    } while (end);
    end = i;
  } while (i);
  return 10;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(10, f(false, false));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(10, f(false, false));
