function g() {
  return throw_because_this_function_is_not_defined();
}
__native_NeverOptimizeFunction(g);

function f7() {
  function f12(a13, a14) {
    let v16 = a13 >>> a14;
    try {
      new BigUint64Array();
      a14 &= v16;
      v16 = 45;
      g();
    } catch(e21) {
      v16 + 3;
    }
  }
  __native_PrepareFunctionForOptimization(f12);
  f12();
}


__native_PrepareFunctionForOptimization(f7);
f7();
f7();
__native_OptimizeFunctionOnNextCall(f7);
f7();
