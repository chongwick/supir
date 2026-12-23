function foo() {
  return 42;
}

__native_PrepareFunctionForOptimization(foo);
let bc = __native_GetBytecode(foo);
bc.frame_size = -56;
__native_InstallBytecode(foo, bc);

__native_OptimizeMaglevOnNextCall(foo);
foo();
