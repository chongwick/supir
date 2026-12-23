function f(x) {
  var x0 = (0 != Math.min(1, 1)) && 1;
  1.1!=(x||x0)
}

__native_PrepareFunctionForOptimization(f);
f(1.1);
f(1.1);
__native_OptimizeFunctionOnNextCall(f);
f(1);
