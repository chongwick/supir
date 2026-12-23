function f() {
  let r = /a/g;
  r.lastIndex = 2147483647;
  return r.test("ab");
}

__native_PrepareFunctionForOptimization(f);
assertFalse(f());
assertFalse(f());
__native_OptimizeMaglevOnNextCall(f);
assertFalse(f());
