let o = { x : "abc" };
o.x = [];

function foo(c) {
  let phi = c ? 0x7fffffff : 42;
  let truncated = phi | 0;
  o.x = phi;
  return truncated;
}

__native_PrepareFunctionForOptimization(foo);
foo(true);

o.x = "abc";
__native_OptimizeFunctionOnNextCall(foo);
foo(true);
assertEquals(0x7fffffff, o.x);
// TODO(dmercadier): re-enable this assertOptimized once Phi untagging has been
// re-enabled.
// assertOptimized(foo);

// Even with a Smi it should be fine because we should ForceHeapObject when
// retagging.
foo(false);
assertEquals(42, o.x);
// TODO(dmercadier): re-enable this assertOptimized once Phi untagging has been
// re-enabled.
//assertOptimized(foo);
