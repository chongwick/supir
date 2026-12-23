function f(a) {
  let v = 3.5 / a;
  let x = 4.5 + v;
  if (x) {
    return 42;
  } else {
    return 12;
  }
}

__native_PrepareFunctionForOptimization(f);
assertEquals(f(), 12);
__native_OptimizeMaglevOnNextCall(f);
assertEquals(f(), 12);
