function t_smi(a) {
  a[0] = 1.5;
};
__native_PrepareFunctionForOptimization(t_smi);
t_smi([1, , 3]);
t_smi([1, , 3]);
t_smi([1, , 3]);
__native_OptimizeFunctionOnNextCall(t_smi);
var ta = [1, , 3];
t_smi(ta);
assertEquals([1.5, , 3], ta);
