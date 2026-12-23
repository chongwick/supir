function foo(a) {
  try {
    return a.slice(-1);
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo("lol");
__native_OptimizeMaglevOnNextCall(foo);
foo();
