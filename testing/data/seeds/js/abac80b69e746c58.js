function* opt(arg = () => arg) {
  let tmp = opt.x;  // GetNamedProperty
  for (;;) {
    arg;
    yield;
    function inner() {
      tmp;
    }
    break;
  }
};
__native_PrepareFunctionForOptimization(opt);
opt();
__native_OptimizeFunctionOnNextCall(opt);
opt();
