function f(o) {
  return o.x instanceof Array;
};
__native_PrepareFunctionForOptimization(f);
var o = {x: 1.5};
o.x = 0;

f(o);
f(o);
__native_OptimizeFunctionOnNextCall(f);
f(o);
