function myfun() {
  // Big enough that the inliner picks `myfun` over the Math.pow callsite.
  for (let i = 0; i < 5; i++);
  return Math.pow;
}

function mycall(f, x, y) { return f(x, y); }

function foo(x, y) { return mycall(myfun(), x, y); }

__native_PrepareFunctionForOptimization(myfun);
__native_PrepareFunctionForOptimization(mycall);
__native_PrepareFunctionForOptimization(foo);

assertEquals(8, foo(2, 3));
assertEquals(Math.pow(2, 0.5), foo(2, 0.5));

// Polymorphic feedback on `f` so the optimizer pass has to reduce the call
// post-inline rather than at build time.
mycall(() => 0, 0, 0);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(8, foo(2, 3));
assertEquals(Math.pow(2, 0.5), foo(2, 0.5));
assertEquals(1, foo(5, 0));
assertEquals(NaN, foo(NaN, 2));
assertOptimized(foo);

// A non-number input deopts through the reduced eager-deopt path; result only --
// opt state after the deopt is not stable across stress variants.
assertEquals(NaN, foo({}, 2));
