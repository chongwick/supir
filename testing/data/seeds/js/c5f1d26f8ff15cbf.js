Object.preventExtensions(Array.prototype);

function foo() {
  var arr = [];
  [...arr, 42, null];
  arr.length = 1;
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
