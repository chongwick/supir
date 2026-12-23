function g(o) {
  return {a : o, b: 42, c: o};
}

function f() {
  var o = {a: {}, b: 43};
  o.a = g(g(o));
  o.c = o.a.c;
  __native_DeoptimizeNow();
  return o.c.a.c.a.c.a.c.b;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(42, f());
assertEquals(42, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(42, f());
