var a = [];

function foo() {
  return a[Symbol.iterator]().next();
};
__native_PrepareFunctionForOptimization(foo);
a.__proto__.push(5);
a.bla = {};

foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
