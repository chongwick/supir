function g(x) {
  return x.f(0,1,2);
}

function f(a,b,c) {
  return 42;
}

__native_PrepareFunctionForOptimization(g);
var object = { };
object.f = f;
for (var i = 0; i < 5; i++) {
  assertEquals(42, g(object));
}
__native_OptimizeFunctionOnNextCall(g);
g(object);

object.f = function(a,b,c) { return 87; };
assertEquals(87, g(object));
