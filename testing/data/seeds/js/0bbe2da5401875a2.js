function foo(o) {
  var s = "";
  for (var i in o) s += i;
  return s;
}

var o = {};
__native_PrepareFunctionForOptimization(foo);
assertEquals("", foo(o));
assertEquals("", foo(o));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("", foo(o));
Object.prototype[0] = 1;
assertEquals("0", foo(o));
