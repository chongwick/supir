let i = 0;
function f() {
  i++;
  if (i > 10) {
    __native_PrepareFunctionForOptimization(f);
    __native_OptimizeFunctionOnNextCall(f);
  }

  new Promise(f);
  return f.x;
}
f();
