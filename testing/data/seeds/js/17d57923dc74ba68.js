function makeFun() {
  function fun(osr_fuse) {
    for (var i = 0; i < 3; ++i) {
      if (i == osr_fuse) __native_OptimizeOsr();
    }
    for (var i = 3; i < 6; ++i) {
      if (i == osr_fuse) __native_OptimizeOsr();
    }
  }
  __native_PrepareFunctionForOptimization(fun);
  return fun;
}
__native_PrepareFunctionForOptimization(makeFun);

makeFun()(7);  // Warm up.
makeFun()(4);  // Optimize once.
makeFun()(1);  // Optimize again.
