function bar(o) {
  return o.hello, Object.getPrototypeOf(o);
};
__native_PrepareFunctionForOptimization(bar);
var y = { __proto__: {}, hello: 44 };
var z = { hello: 45 };

bar(y);
bar(z);
bar(y);
__native_OptimizeFunctionOnNextCall(bar);
bar(y);
