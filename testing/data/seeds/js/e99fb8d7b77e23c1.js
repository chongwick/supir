function optimize(f) {
  __native_PrepareFunctionForOptimization(f);
  f("a");
  f("b");
  __native_OptimizeFunctionOnNextCall(f);
}

function f(s) { return s.match(/^a/); }
optimize(f);
assertEquals(["a"], [...f("a")]);
assertNull(f("b"));

RegExp.prototype[Symbol.match] = function(s) { return "replaced:" + s; };
assertEquals("replaced:b", f("b"));
assertEquals("replaced:a", f("a"));

optimize(f);
assertEquals("replaced:b", f("b"));
assertEquals("replaced:a", f("a"));
