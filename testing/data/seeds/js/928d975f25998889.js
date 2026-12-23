function f(a, b, cb) {
  cb();
  return a + b;
}
function noop() {}
function compileBaseline() { __native_CompileBaseline(f); }

__native_PrepareFunctionForOptimization(f);

// Interpreter: byte = SignedSmall.
for (let i = 0; i < 10; i++) f(1, 2, noop);

// Compile baseline from inside a live interpreted frame of f, so baseline
// picks the SignedSmall stub. The interpreted frame then widens the byte to
// Any with a string add.
f("a", "b", compileBaseline);

// Baseline: the SignedSmall stub misses on HeapNumbers. This must merge into
// the existing Any feedback rather than overwrite it with Number.
f(1.5, 2.5, noop);

__native_OptimizeFunctionOnNextCall(f);
f(1.5, 2.5, noop);
assertOptimized(f);

// With Any feedback the optimized code uses a generic add and must not deopt.
assertEquals("ab", f("a", "b", noop));
assertOptimized(f);
