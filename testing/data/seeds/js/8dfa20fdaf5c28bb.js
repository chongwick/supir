var pop = Array.prototype.pop;

function foo(a) {
  a.length;
  return pop.call(a);
}

var a = new Array(4);
var o = {}
o.__defineGetter__(0, function() { return 1; });

__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo(a));
assertEquals(undefined, foo(a));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(a));
Array.prototype.__proto__ = o;
assertEquals(1, foo(a));
