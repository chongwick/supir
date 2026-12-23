function bailout() { throw "bailout"; }
var global;

function foo(x, fun) {
  var a = x + 1;
  var b = x + 2;  // Need another Simulate to fold the first one into.
  global = true;  // Need a side effect to deopt to.
  fun();
  return a;
}
__native_PrepareFunctionForOptimization(foo);

__native_PrepareFunctionForOptimization(foo);
assertThrows("foo(1, bailout)");
assertThrows("foo(1, bailout)");
__native_OptimizeFunctionOnNextCall(foo);
assertThrows("foo(1, bailout)");
assertEquals(2, foo(1, function() {}));
