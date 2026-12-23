function foo(ta) {
  return ta.length;
}
__native_PrepareFunctionForOptimization(foo);

// Invalidate the ArrayBufferDetached protector before compiling.
(function() {
  const ab = new ArrayBuffer(8);
  let ta1 = new Uint32Array(ab);
  let ta2 = new Uint32Array(ab);
  __native_ArrayBufferDetach(ab);
})();

let ab2 = new ArrayBuffer(8);
let ta = new Uint32Array(ab2);
// Defeat ta tracking.
let ta2 = new Uint32Array(ab2);
assertEquals(2, foo(ta));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(2, foo(ta));
assertOptimized(foo);

// If ab2 gets detached, we don't deopt.
__native_ArrayBufferDetach(ab2);
assertOptimized(foo);

// But we deopt if the detached AB is actually accessed.
assertEquals(0, foo(ta));
assertUnoptimized(foo);
