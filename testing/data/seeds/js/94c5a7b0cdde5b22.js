let slot = 0;
function foo(a) {
  slot = a;
}
__native_PrepareFunctionForOptimization(foo);
foo(0x4fffffff);
__native_OptimizeFunctionOnNextCall(foo);
foo();
