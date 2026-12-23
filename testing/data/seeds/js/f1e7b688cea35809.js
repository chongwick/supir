function opt(flag){
  ((flag||(Math.max(-0,0)))==0)
}

__native_PrepareFunctionForOptimization(opt);
try{opt(false)}catch{}
__native_OptimizeFunctionOnNextCall(opt)
try{opt(false)}catch{}
