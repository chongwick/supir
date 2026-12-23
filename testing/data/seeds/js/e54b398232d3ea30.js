function tryCall(f) {
  try {
    return f();
  } catch (e) {
  }
}
__native_PrepareFunctionForOptimization(tryCall);
__native_DisableEagerInlining(tryCall);
// Exercise the catch path so Maglev emits a return merge Phi instead of
// deoptimizing on exception.
tryCall(() => { throw 0; });

function makeArray() {
  return [1, 2, 3];
}
__native_PrepareFunctionForOptimization(makeArray);
__native_DisableEagerInlining(makeArray);

function readLength(x) {
  // Keep bytecode larger than tryCall/makeArray so MaglevInliner inlines
  // tryCall and makeArray first, reducing `arr` to a single-input Phi wrapping
  // an InlinedAllocation before inlining this polymorphic load.
  const a = x.length;
  const b = x.length;
  const c = x.length;
  const d = x.length;
  return a + b + c + d;
}
__native_PrepareFunctionForOptimization(readLength);
__native_DisableEagerInlining(readLength);

function foo() {
  const arr = tryCall(makeArray);
  readLength(1);
  return readLength(arr);
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(12, foo());
assertEquals(12, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(12, foo());
