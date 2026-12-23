function f(x) {
  let i = 0;
  if (x) {
  } else {
    if (x === 0) {
    }
  }
  while (i < 5) {
    i++;
  }
}
__native_PrepareFunctionForOptimization(f);
f(1);
__native_OptimizeFunctionOnNextCall(f);
f();
