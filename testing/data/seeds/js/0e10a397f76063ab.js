async function foo(cond) {
  while (cond) {
    cond.a;
    while (cond) {
      await 1;
      cond.b;
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(false);
__native_OptimizeFunctionOnNextCall(foo, "concurrent");
foo(false);
__native_FinalizeOptimization();
