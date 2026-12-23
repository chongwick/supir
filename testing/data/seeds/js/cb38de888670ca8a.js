function trigger(s) {
  return s.charCodeAt(0);
}

let s = 'AAAAA';
__native_PrepareFunctionForOptimization(trigger);
trigger(s);
__native_OptimizeFunctionOnNextCall(trigger);
trigger(s);

// Mark string object for corruption on access.
Sandbox.markForCorruptionOnAccess(s, 'chars');

let seen = new Set();
for (let i = 0; i < 100; i++) {
  let val = trigger(s);
  seen.add(val);
  // Verify 8-bit zero-extended bounds.
  assertTrue(val >= 0 && val <= 255, `Out of bounds byte load: ${val}`);
}
