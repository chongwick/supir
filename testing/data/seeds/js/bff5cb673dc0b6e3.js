let o = () => {};
function foo() {
  for (let i = 0; i < 2; ++i) {
    o.e = 4096;
  }
  --o;
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
