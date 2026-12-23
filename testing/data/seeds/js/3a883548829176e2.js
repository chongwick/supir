const v0 = [4.5];
function f7() {
  v0[268435] = undefined;
  `foooo000000000000000000000000000 ${undefined}`;
}
__native_PrepareFunctionForOptimization(f7);
f7();
__native_OptimizeMaglevOnNextCall(f7);
f7();
