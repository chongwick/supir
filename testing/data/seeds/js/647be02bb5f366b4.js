function opt() {
  try {
    Reflect.apply("".localeCompare, undefined, [undefined]);
    return false;
  } catch(e) {
    return true;
  }
}

__native_PrepareFunctionForOptimization(opt);
assertTrue(opt());
assertTrue(opt());
__native_OptimizeFunctionOnNextCall(opt);
assertTrue(opt());
assertTrue(opt());
