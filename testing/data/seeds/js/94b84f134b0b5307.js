function foo(a) {
  return a.pop();
}

var a = new Array(4);

__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo(a));
assertEquals(undefined, foo(a));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(a));
Object.prototype.__defineGetter__(0, function() { return 1; });
assertEquals(1, foo(a));
