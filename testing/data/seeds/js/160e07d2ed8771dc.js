function myfun() {
  // Big enough that the inliner picks `myfun` over the Math.trunc callsite.
  for (let i = 0; i < 5; i++);
  return Math.trunc;
}

function mycall(f, x) { return f(x); }

function foo(x) { return mycall(myfun(), x); }

__native_PrepareFunctionForOptimization(myfun);
__native_PrepareFunctionForOptimization(mycall);
__native_PrepareFunctionForOptimization(foo);

assertEquals(1, foo(1.7));
assertEquals(-1, foo(-1.7));

// Polymorphic feedback on `f` so the optimizer pass has to reduce the call
// post-inline rather than at build time.
mycall(() => 0, 0);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo(1.7));
assertEquals(-1, foo(-1.7));
assertEquals(3, foo(3));
assertOptimized(foo);

// A non-number input is handled gracefully whether or not the rounding op is
// reduced on this architecture.
assertEquals(NaN, foo({}));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo({}));
assertEquals(1, foo(1.7));
assertOptimized(foo);
