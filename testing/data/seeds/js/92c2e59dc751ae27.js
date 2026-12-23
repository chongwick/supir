var a = "a".repeat(__native_StringMaxLength());

function foo(a, b) {
  try {
    return a + "0123";
  } catch (e) {
    return e;
  }
}

__native_PrepareFunctionForOptimization(foo);
assertEquals("a0123", foo("a"));
assertEquals("a0123", foo("a"));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals("a0123", foo("a"));
assertOptimized(foo);

// Triggering a thow by creating a too-large string. This will deopt the
// function since this is the 1st time that it throws.
assertInstanceof(foo(a), RangeError);
assertUnoptimized(foo);

// Reoptimizing the function. This time, it should deopt after throwing.
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("a0123", foo("a"));
assertInstanceof(foo(a), RangeError);
assertOptimized(foo);
