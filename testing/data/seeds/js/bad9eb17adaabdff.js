function foo(arg) {
  var a = arg();
  return a;
};
__native_PrepareFunctionForOptimization(foo);

foo(Array);
foo(Array);
__native_OptimizeFunctionOnNextCall(foo);
// Compilation of foo will crash without the bugfix for 244461
foo(Array);
