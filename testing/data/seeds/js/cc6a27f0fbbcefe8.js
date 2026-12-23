function f(x, y) {
  let is_eq = x === y;
  let r = is_eq + 2;
  if (x === y) {
    return r + 42;
  } else {
    return r + 25;
  }
}

let o = {};

__native_PrepareFunctionForOptimization(f);
assertEquals(27, f(o, []));
assertEquals(45, f(o, o));
__native_OptimizeMaglevOnNextCall(f);
assertEquals(27, f(o, []));
assertEquals(45, f(o, o));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(27, f(o, []));
assertEquals(45, f(o, o));
assertOptimized(f);

// Making sure that strings trigger a deopt (since === for strings is regular
// string equality, not reference equality).
assertEquals(45, f("abcdefghijklmno", "abcde" + "fghijklmno"));
assertUnoptimized(f);
