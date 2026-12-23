function f1() {
  return(Infinity != true);
}
__native_PrepareFunctionForOptimization(f1);
assertTrue(f1());
__native_OptimizeFunctionOnNextCall(f1);
assertTrue(f1());

function f2() {
  return(true != Infinity);
}
__native_PrepareFunctionForOptimization(f2);
assertTrue(f2());
__native_OptimizeFunctionOnNextCall(f2);
assertTrue(f2());

function two() { return 1.1; }
function f3(t) {
  if ((t == true) == two()) { return true; }
  return false;
}
__native_PrepareFunctionForOptimization(two);
__native_PrepareFunctionForOptimization(f3);
assertFalse(f3(true));
__native_OptimizeFunctionOnNextCall(f3);
assertFalse(f3(true));

function mz() { return -0.0; }
function f4(t) {
  if ((t == false) == mz()) { return true; }
  return false;
}
__native_PrepareFunctionForOptimization(mz);
__native_PrepareFunctionForOptimization(f4);
assertTrue(f4(true));
__native_OptimizeFunctionOnNextCall(f4);
assertTrue(f4(true));
