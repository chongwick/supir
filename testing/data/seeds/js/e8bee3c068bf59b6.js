function outer() {
  try {
    throw 1;
  } catch (e) {}

  function inner(arg1, arg2) {
    for (let i = 0; i < 5; i++) {
      Number.isNaN(Math.log10(arg2), inner);
      arg2 = arg1;
    }
  }
  inner(inner, inner);
}

__native_PrepareFunctionForOptimization(outer);
outer();
outer();
__native_OptimizeFunctionOnNextCall(outer);
outer();
