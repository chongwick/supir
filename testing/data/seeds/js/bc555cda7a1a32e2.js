function f(o) {
  return o.x;
};
__native_PrepareFunctionForOptimization(f);
var o1 = {x: 1};
var o2 = {__proto__: {x: 2}};

f(o2);
f(o2);
f(o2);
f(o1);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1, f(o1));
assertEquals(2, f(o2));
