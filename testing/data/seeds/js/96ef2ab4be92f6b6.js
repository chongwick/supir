let o = [0.5]

function foo(x, store) {
  x + 0.5; // Give x a float64_alternative
  if (store) {
    o[0] = x;
  }
}

__native_PrepareFunctionForOptimization(foo);
// Warm up the add with NumberOrOddball feedback, but keep the store as
// a double store.
foo(2.3, true);
foo(undefined, false);

__native_OptimizeMaglevOnNextCall(foo);
// Storing a number should work.
foo(2.3, true);
assertEquals(2.3, o[0]);
// Storing an oddball should work and not store the ToNumber of that oddball.
foo(undefined, true);
assertEquals(undefined, o[0]);
assertEquals(__native_IsUndefinedDoubleEnabled(), __native_HasHoleyElements(o));
