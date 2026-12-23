function test1(s) {
  return s.toString;
}
__native_PrepareFunctionForOptimization(test1);
assertSame(test1(Symbol()), Symbol.prototype.toString);
assertSame(test1(Symbol()), Symbol.prototype.toString);
__native_OptimizeFunctionOnNextCall(test1);
assertSame(test1(Symbol()), Symbol.prototype.toString);

function test2(s) {
  return s.valueOf;
}
__native_PrepareFunctionForOptimization(test2);
assertSame(test2(Symbol()), Symbol.prototype.valueOf);
assertSame(test2(Symbol()), Symbol.prototype.valueOf);
__native_OptimizeFunctionOnNextCall(test2);
assertSame(test2(Symbol()), Symbol.prototype.valueOf);

Symbol.prototype.foo = 1;
function test3(s) {
  return s["foo"];
}
__native_PrepareFunctionForOptimization(test3);
assertEquals(test3(Symbol()), 1);
assertEquals(test3(Symbol()), 1);
__native_OptimizeFunctionOnNextCall(test3);
assertEquals(test3(Symbol()), 1);

Symbol.prototype.bar = function() { "use strict"; return this; }
function test4(s) {
  return s.bar();
}
__native_PrepareFunctionForOptimization(test4);
var s = Symbol("foo");
assertEquals(test4(s), s);
assertEquals(test4(s), s);
__native_OptimizeFunctionOnNextCall(test4);
assertEquals(test4(s), s);
