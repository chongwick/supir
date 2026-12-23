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
assertOptimized(f);

Object.defineProperty(RegExp, Symbol.species, { value: undefined });
assertUnoptimized(f);
assertEquals(["a"], [...f("a")]);
assertNull(f("b"));

optimize(f);
assertEquals(["a"], [...f("a")]);
assertNull(f("b"));
