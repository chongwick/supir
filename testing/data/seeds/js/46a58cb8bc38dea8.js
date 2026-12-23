var o = { f : 0 };

var shouldDeopt = true;

// This tests a scenario where a function has an embedded object reference,
// the function is lazy-deoptimized, the object is then collected, but the
// code object keeps the dangling pointer.

function deopt() {
  if (shouldDeopt) {
    // Change the global object. This deoptimizes function f because
    // it optimistically embedded the reference to o as a constant.
    o = { f : 2 };
    // Collect the original object o; at this point, f should invalidate
    // its invalid reference to the original object.
    gc();
  }
}

// Forwarding function to make sure that function f is not the topomost
// optimized frame (GC treats reference from topmost optimized code strongly).
function dummy_opt() { deopt(); }
function dummy() { dummy_opt(); }
__native_NeverOptimizeFunction(deopt);
__native_NeverOptimizeFunction(dummy);

// When optimized, the function f embeds the constant reference
// to the original object o.
function f() {
  dummy();
  return o.f;
}

shouldDeopt = false;
__native_PrepareFunctionForOptimization(dummy_opt);
f();
f();
__native_OptimizeFunctionOnNextCall(dummy_opt);
f();
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);

shouldDeopt = true;
assertEquals(2, f());
