function* __f_0() {
  {
    let x = () => x;
    try {
    } catch (e) {}
    return x;
  }
}
__native_PrepareFunctionForOptimization(__f_0);
__native_OptimizeFunctionOnNextCall(__f_0);
__f_0();
