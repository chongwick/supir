function f(x) {
  if (x != "x") {
    var o = {a: (x + 1) * 1.5};
    __native_DeoptimizeNow();
    return o.a;
  }
}

f(1.5); f(2.5); f(NaN);

function g(x) {
  f(""+x);
}

__native_PrepareFunctionForOptimization(g);
g("x"); g("x");
__native_OptimizeFunctionOnNextCall(g);
g("x");
