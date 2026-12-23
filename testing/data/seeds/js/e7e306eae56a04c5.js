function f(i) {
  var j;
  var o;
  if (i) {
  } else {
    if (j) {
    } else {
    }
  }
  return o;
}

__native_PrepareFunctionForOptimization(f);
f(false, true);

__native_OptimizeMaglevOnNextCall(f);
f(false, true);
f(false, true);
f(false, true);
