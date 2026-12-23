function f7() {
  for (let v9 = 0; v9 < 2; v9++) {
    globalThis & globalThis;
  }
  return f7;
}

function outer() {
  return f7().call();
}

__native_PrepareFunctionForOptimization(outer);
outer();
outer();
__native_OptimizeFunctionOnNextCall(outer);
outer();
