var __v_12 = 1;
function foo() {
  return (__v_12 << -675) % __v_12;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
