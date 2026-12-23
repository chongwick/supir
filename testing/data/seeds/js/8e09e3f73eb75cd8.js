function get_obj() {
  return { x : 42 };
}

function foo(b) {
  // Getting an object from a non-eager-inlined function. This means that when
  // building the initial graph for `foo`, `obj` will not be in the
  // VirtualObject lists of the DeoptFrames (since when the DeoptFrames are
  // created, `obj` is just an opaque CallKnownJSFunction).
  let obj = get_obj();

  for (let i = 0; i < 10; i++) {
    // A loop so that we get a JumpLoop at this end, which holds an eager
    // DeoptFrame despite not having can_eager_deopt properties.
  }

  if (b) {
    // Keeping `outer_obj` alive, but not without blocking eliding: we won't
    // have feedback for this path so we'll get an unconditional deopt.
    return obj.x;
  }
}

__native_PrepareFunctionForOptimization(get_obj);
__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(false);

__native_OptimizeFunctionOnNextCall(foo);
foo(false);
assertOptimized(foo);

// Triggering deopt, checking result.
assertEquals(42, foo(true));
assertUnoptimized(foo);
