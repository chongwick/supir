function bar(x) {
  foo([]);
}
function foo(arr) {
  arr.forEach(bar);
}

foo([]);
__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
foo([]);
bar([]);
foo([]);
__native_OptimizeFunctionOnNextCall(foo);
foo([]);
