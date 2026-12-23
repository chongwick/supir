function foo(flag, a, val, skip) {
  let r = "abcdefghijklmn" + (0 | flag);
  if (flag) {
    (0 | flag) + (a + r).length;
  }
  try {
    with (val) {
      return 2;
    }
  } catch {}
  if (skip) return 3;
  intentionallyMissing;
  return (null?.foo().bar)();
}

__native_PrepareFunctionForOptimization(foo);
foo(true, "x", null, true);
foo(false, {}, 1, true);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(() => foo(false, 0x18800000, null, false), ReferenceError);
