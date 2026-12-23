function f(x) {
  x ** 1 === '';
};
__native_PrepareFunctionForOptimization(f);
f();
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();

function g(x) {
  '' === x ** 1;
};
__native_PrepareFunctionForOptimization(g);
g();
g();
g();
__native_OptimizeFunctionOnNextCall(g);
g();
