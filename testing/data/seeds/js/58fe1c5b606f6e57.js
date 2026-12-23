function f() {
  __native_DeoptimizeFunction(g);
}
__native_NeverOptimizeFunction(f);

function g(o) {
  f();
  return h(o);
}

function h(o) {
  return o.x;
}

__native_PrepareFunctionForOptimization(g);
g({x : 1});
g({x : 2});
__native_OptimizeFunctionOnNextCall(g);
g({x : 3});
__native_PrepareFunctionForOptimization(h);
__native_OptimizeFunctionOnNextCall(h);
g({x : 4});
g({y : 1, x : 3});
