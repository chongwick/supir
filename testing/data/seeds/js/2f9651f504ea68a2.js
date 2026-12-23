function f(o) {
  for (var i = 1; i < 2; ++i) {
    var y = o.y;
  }
}
f({y: 1.1});
f({y: 1.1});

function g(x) {
  f({z: x});
};
__native_PrepareFunctionForOptimization(g);
g(1);
g(2);
__native_OptimizeFunctionOnNextCall(g);
g(1);
