function opt_me() {
  deopt();
}

function deopt() {
  __native_DeoptimizeFunction(opt_me);
  gc();
}
__native_NeverOptimizeFunction(deopt);

__native_PrepareFunctionForOptimization(opt_me);
opt_me();
opt_me();
__native_OptimizeFunctionOnNextCall(opt_me);
opt_me();
