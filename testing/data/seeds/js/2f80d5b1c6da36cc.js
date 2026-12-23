function f(x) {
  return (x ? "" >> 0 : "") + /a/;
};
__native_PrepareFunctionForOptimization(f);
;
__native_OptimizeFunctionOnNextCall(f);
f();
