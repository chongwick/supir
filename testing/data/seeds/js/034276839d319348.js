function __f_0() {
  let x = 2.2;
  let y = {a: {}, b: [x], c: {}};
  console.log("");
}

__native_PrepareFunctionForOptimization(__f_0);
__f_0();
__f_0();
__native_OptimizeMaglevOnNextCall(__f_0);
__f_0();
