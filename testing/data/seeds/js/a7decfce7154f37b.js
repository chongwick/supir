function maybeThrow(maybe) {
  if (maybe) { throw 'lol'; }
}
__native_NeverOptimizeFunction(maybeThrow);

function foo(size, throwEarly) {
  let a = new Uint8Array(size);
  let b = a.length;
  try {
    maybeThrow(throwEarly);
    b = 42;
    maybeThrow(!throwEarly);
  } catch(e) {
    return b;
  }
  assertUnreachable();
}
__native_PrepareFunctionForOptimization(foo);

foo(100, true);
foo(100, false);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(100, foo(100, true));
assertEquals(42, foo(100, false));
assertOptimized(foo);

// Also large JSTypedArray lengths are supported.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  assertEquals(largeLength, foo(largeLength, true));
  assertEquals(42, foo(largeLength, false));
  assertOptimized(foo);
}
