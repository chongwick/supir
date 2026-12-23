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
Object.defineProperty(RegExp.prototype, "flags", {
  get() { calls++; return ""; }, configurable: true });
assertNull(f("b"));
assertEquals(1, calls);
assertEquals(["a"], [...f("a")]);
assertEquals(2, calls);

optimize(f);
assertNull(f("b"));
assertEquals(["a"], [...f("a")]);
assertEquals(6, calls);
