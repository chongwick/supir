var o = {}
Object.defineProperty(o, "x", {
  set: function(v) { throw 7; }
});

function foo(o) {
  var x = 1;
  try { o.x = 2; } catch (e) { x = e; }
  return x;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(7, foo(o));
assertEquals(7, foo(o));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(7, foo(o));
