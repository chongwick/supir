function poly(x) {
  return x.foo;
};
__native_PrepareFunctionForOptimization(poly);
var one = {foo: 0};
var two = {foo: 0, bar: 1};
var three = {bar: 0};
three.__proto__ = {};
three.__proto__.__proto__ = {};
three.__proto__.__proto__.__proto__ = {};
three.__proto__.__proto__.__proto__.__proto__ = {};
three.__proto__.__proto__.__proto__.__proto__.__proto__ = {};

poly(one);
poly(two);
poly(three);

__native_OptimizeFunctionOnNextCall(poly);

poly(one);
poly(two);
poly(three);
