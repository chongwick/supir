const o = {
  x: 9
};
o.__proto__ = Array.prototype;

function foo(o) {
  return o.indexOf(undefined);
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(-1, foo(o));
assertEquals(-1, foo(o));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-1, foo(o));
