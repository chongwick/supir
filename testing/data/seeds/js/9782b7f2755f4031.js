function f0() {
  const v0 = () => {};
  function f1(v1) {
    return v0[v1];
  }
  f1("c" + "c");
  f1("c" + "c");
  f1();
}

__native_PrepareFunctionForOptimization(f0);
f0();
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
