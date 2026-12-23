function f(obj, ...args) {
  obj['toString'](...args);
}
__native_PrepareFunctionForOptimization(f);

function g(x) {
  /1/.test(x);
  for (let i = 0; i < x.length; ++i) {
    for (let j = 0; j < 1; j++) {
      x--;
    }
  }
  f(true, x);
}
__native_PrepareFunctionForOptimization(g);
g(1);
__native_OptimizeMaglevOnNextCall(g);
g(1);
