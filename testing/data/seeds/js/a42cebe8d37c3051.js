function foo(o) {
  var s = "";
  for (var i in o) s += i;
  return s;
}
var o = {a:1, b:2, c:3};
__native_PrepareFunctionForOptimization(foo);
assertEquals("abc", foo(o));
assertEquals("abc", foo(o));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("abc", foo(o));
Object.prototype.d = 4;
assertEquals("abcd", foo(o));
