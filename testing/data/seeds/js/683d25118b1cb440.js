function f(x) {
  var c = x * x << 366;
  var a = c + c;
  return a;
};
__native_PrepareFunctionForOptimization(f);
f(1);
f(1);
__native_OptimizeFunctionOnNextCall(f);
f(1);
