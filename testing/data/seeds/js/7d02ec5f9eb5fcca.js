function foo(className) {
  var obj = {x: 12, y: 13};
  delete obj.x;
  obj[Symbol.toStringTag] = className;
  return obj.toString();
}

__native_PrepareFunctionForOptimization(foo);
assertEquals('[object A]', foo('A'));
assertEquals('[object B]', foo('B'));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals('[object C]', foo('C'));
