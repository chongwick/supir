function funky() { return false; }
var global;

function foo(x, fun) {
  var a = x + 1;
  var b = x + 2;  // Need another Simulate to fold the first one into.
  global = true;  // Need a side effect to deopt to.
  if (fun()) {
    return a;
  }
  return 0;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo(1, funky));
assertEquals(0, foo(1, funky));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo(1, funky));
assertEquals(2, foo(1, function() { return true; }));
