function f(x) {
  if (x.a) {
    return x.b + 1;
  }
  return x.c;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(10, f({a: true, b: 9}));
assertEquals(30, f({a: false, b: 9, c: 30}));

__native_OptimizeFunctionOnNextCall(f);
assertEquals(10, f({a: true, b: 9}));
assertEquals(30, f({a: false, b: 9, c: 30}));
