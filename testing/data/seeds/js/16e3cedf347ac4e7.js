[1].values().extra = 1;

function sink(...args) {}
__native_PrepareFunctionForOptimization(sink);

function helper(o, cond) {
  if (cond) {
    sink(o.a);
  }
}
__native_PrepareFunctionForOptimization(helper);

function g(cond) {
  let iter = [1].values();
  delete {}.a;
  helper(iter, cond);
}
__native_PrepareFunctionForOptimization(g);

helper({ a: 42 }, true);

g(false);
__native_OptimizeMaglevOnNextCall(g);
g(false);
