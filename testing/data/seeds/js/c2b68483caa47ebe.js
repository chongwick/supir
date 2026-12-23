var ta = new Uint8ClampedArray(10);
function foo(ta, i, v) {
  ta[i] = v;
}

__native_PrepareFunctionForOptimization(foo);
foo(ta, 0, 1);
__native_OptimizeMaglevOnNextCall(foo);
foo(ta, 0, undefined);
foo(ta, 0, undefined);
foo(ta, 0, undefined);
foo(ta, 0, undefined);

// ToNumber(undefined) is NaN, which clamps to 0.
assertEquals(0, ta[0]);
// Without the fix this would deopt on every call, so the function would no
// longer be Maglev-optimized here.
assertMaglevved(foo);
