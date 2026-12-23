function f0() {
  function f2(v1) {
    v1();
    __native_DeoptimizeFunction(f0);
    __native_ThrowStackOverflow();
  }
  const v0 = new Promise(f2);
}
function f1() {
  const v3 = [].values().__proto__;
  v3.return = f0;
  try {
    new WeakSet([1]);
  } catch (v4) {}
}
__native_PrepareFunctionForOptimization(f0);
f1();
__native_OptimizeFunctionOnNextCall(f0);
f1();
