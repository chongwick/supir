function f(o) { return o.g(); }
function g() { return 42; }

__native_PrepareFunctionForOptimization(f);
var object = { };
object.g = g;
for (var i = 0; i < 5; i++) f(object);
__native_OptimizeFunctionOnNextCall(f);
f(object);
assertEquals(42, f(object));

object = { g: function() { return 87; } };
assertEquals(87, f(object));
