function f_eval() {
  let i = 0.1;
  eval();
  if (i) {
    const c = {};
    eval();
  }
}

__native_PrepareFunctionForOptimization(f_eval);
f_eval();
f_eval();
__native_OptimizeFunctionOnNextCall(f_eval);
f_eval();
assertOptimized(f_eval);
