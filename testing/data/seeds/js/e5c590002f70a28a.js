function f(__v_51, __v_52, __v_53) {
  var a = false;
  var b = a;
  try {
    var c = false + false;
  } catch {}
  try {
    var d = false - (null == true);
  } catch {}
  return a + b - c + d;
}
__native_PrepareFunctionForOptimization(f);
assertEquals(0, f());
__native_OptimizeMaglevOnNextCall(f);
assertEquals(0, f());
