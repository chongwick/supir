function changeMap(obj) {
  obj.blub = 42;
}

function foo(obj) {
  return obj.bind(changeMap(obj));
}

__native_NeverOptimizeFunction(changeMap);
__native_PrepareFunctionForOptimization(foo);
foo(function(){});
foo(function(){});
__native_OptimizeFunctionOnNextCall(foo);
foo(function(){});
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo(function(){});
assertOptimized(foo);
