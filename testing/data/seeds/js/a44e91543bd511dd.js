function foo(__v_6, __v_7) {
  return +__v_6.x;
}

__native_PrepareFunctionForOptimization(foo);
foo({ x: 42 });
foo(false);
__native_OptimizeMaglevOnNextCall(foo);
foo(false);

assertEquals(NaN, foo(false));
