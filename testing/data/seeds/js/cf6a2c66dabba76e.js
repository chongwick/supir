function g(o) {
  return o.x;
};
__native_PrepareFunctionForOptimization(g);
Object.defineProperty(g, 'x', {set(v) {}});

g.prototype = 1;
g(g);
g(g);
__native_OptimizeFunctionOnNextCall(g);
g(g);
