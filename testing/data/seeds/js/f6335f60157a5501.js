function DeoptFromTry(x) {
  try {
    __native_DeoptimizeFunction(DeoptFromTry);
    throw x;
  } catch (e) {
    return e + 1;
  }
  return x + 2;
}
__native_PrepareFunctionForOptimization(DeoptFromTry);
__native_OptimizeFunctionOnNextCall(DeoptFromTry);
assertEquals(24, DeoptFromTry(23));


function DeoptFromCatch(x) {
  try {
    throw x;
  } catch (e) {
    __native_DeoptimizeFunction(DeoptFromCatch);
    return e + 1;
  }
  return x + 2;
}
__native_PrepareFunctionForOptimization(DeoptFromCatch);
__native_OptimizeFunctionOnNextCall(DeoptFromCatch);
assertEquals(24, DeoptFromCatch(23));


function DeoptFromFinally_Return(x) {
  try {
    throw x;
  } finally {
    __native_DeoptimizeFunction(DeoptFromFinally_Return);
    return x + 1;
  }
  return x + 2;
}
__native_PrepareFunctionForOptimization(DeoptFromFinally_Return);
__native_OptimizeFunctionOnNextCall(DeoptFromFinally_Return);
assertEquals(24, DeoptFromFinally_Return(23));


function DeoptFromFinally_ReThrow(x) {
  try {
    throw x;
  } finally {
    __native_DeoptimizeFunction(DeoptFromFinally_ReThrow);
  }
  return x + 2;
}
__native_PrepareFunctionForOptimization(DeoptFromFinally_ReThrow);
__native_OptimizeFunctionOnNextCall(DeoptFromFinally_ReThrow);
assertThrows("DeoptFromFinally_ReThrow(new Error)", Error);
