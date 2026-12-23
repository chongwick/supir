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

let calls = 0;
RegExp.prototype.exec = function(s) { calls++; return null; };
assertNull(f("b"));
assertEquals(1, calls);
assertNull(f("a"));
assertEquals(2, calls);

optimize(f);
assertNull(f("b"));
assertNull(f("a"));
assertEquals(6, calls);
