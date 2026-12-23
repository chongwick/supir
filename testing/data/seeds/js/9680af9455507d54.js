function f1() {
  const v3 =[f1].entries();
  with (v3) {
      length = Int8Array;
  }
  v3.next();
}
__native_PrepareFunctionForOptimization(f1);
f1();
__native_OptimizeFunctionOnNextCall(f1);
f1();
