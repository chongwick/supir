function foo(o) {
  var s = "";
  for (var i in o) s += i;
  return s;
}

var a = [];
__native_PrepareFunctionForOptimization(foo);
assertEquals("", foo(a));
assertEquals("", foo(a));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("", foo(a));
Array.prototype.x = 4;
assertEquals("x", foo(a));
