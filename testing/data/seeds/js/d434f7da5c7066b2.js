function f(b, n) {
  let a;
  if (b) {
    a = 2;
  } else {
    a = n%n;
  }
  return a;
}

__native_PrepareFunctionForOptimization(f);
f(false, 2);
__native_OptimizeMaglevOnNextCall(f);
f(false, 2);
