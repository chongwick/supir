var o = {v:1};
var deopt = false;
Object.defineProperty(o, "x", {
  get: function() {
    if (deopt) __native_DeoptimizeFunction(foo);
    return 1;
  }
});

function bar(x, y, z) {
  return x + z;
}

function foo(o, x) {
  return bar(1, (o[x], 2), 3);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(4, foo(o, "v"));
assertEquals(4, foo(o, "v"));
assertEquals(4, foo(o, "x"));
assertEquals(4, foo(o, "x"));
__native_OptimizeFunctionOnNextCall(foo);
deopt = true;
assertEquals(4, foo(o, "x"));
