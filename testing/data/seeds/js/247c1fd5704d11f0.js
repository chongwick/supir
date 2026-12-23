function bar(a) {
  return a.x;
}

function foo(a) {
  return 1 * bar(a);
}

var obj = {x: 2};

__native_PrepareFunctionForOptimization(foo);
foo(obj, obj);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(() => foo());
