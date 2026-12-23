function inlinee() {
  return eval("1");
}
__native_PrepareFunctionForOptimization(inlinee);

function test() {
  for (let loop_var = 0; loop_var < 1; ) {
    ~loop_var;
    inlinee(loop_var);
    loop_var = 2.5;
  }
}

__native_PrepareFunctionForOptimization(test);
test();
__native_OptimizeMaglevOnNextCall(test);
test();
