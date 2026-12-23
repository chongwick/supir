function changeMap(obj) {
  obj.blub = 42;
}

function reducer(acc, val, i, obj) {
  return changeMap(obj);
}

function foo(obj) {
  return obj.reduce(reducer);
}

__native_NeverOptimizeFunction(reducer);
__native_PrepareFunctionForOptimization(foo);
foo([0, 1, 2]);
foo([0, 1, 2]);
__native_OptimizeFunctionOnNextCall(foo);
foo([0, 1, 2]);
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo([0, 1, 2]);
assertOptimized(foo);
