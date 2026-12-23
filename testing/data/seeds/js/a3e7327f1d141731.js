var o = { a: 0 };

function f(x) {
  return -o.a + 0;
};
__native_PrepareFunctionForOptimization(f);
;
assertEquals('Infinity', String(1 / f()));
assertEquals('Infinity', String(1 / f()));
__native_OptimizeFunctionOnNextCall(f);
assertEquals('Infinity', String(1 / f()));
