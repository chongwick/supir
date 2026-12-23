function getConst() {
  return 42;
}

function caller() {
  let x = getConst();
  let y = x | 0;
  __native_TurbofanStaticAssert(y == 42);
}

__native_PrepareFunctionForOptimization(getConst);
__native_PrepareFunctionForOptimization(caller);
caller();
__native_OptimizeFunctionOnNextCall(caller);
caller();
