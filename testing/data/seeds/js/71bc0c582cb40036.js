function g() {
  return 42;
}

var o = {};

function f(o, x) {
  o.f = x;
}

__native_PrepareFunctionForOptimization(f);

f(o, g);
f(o, g);
f(o, g);
assertEquals(42, o.f());
__native_OptimizeFunctionOnNextCall(f);
f(o, function() { return 0; });
assertEquals(0, o.f());
