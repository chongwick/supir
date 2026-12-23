function foo() {
  var a = [0];
  Object.preventExtensions(a);
  return a.pop();
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
