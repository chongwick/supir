function createHTML() {
  return '' + '<div><div><di';
};
__native_PrepareFunctionForOptimization(createHTML);
createHTML();
__native_OptimizeFunctionOnNextCall(createHTML);

/./.test(createHTML());
