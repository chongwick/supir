function foo() {
  try {
    const v = class {}();
  } catch (e) {
    print('boom');
  }
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
