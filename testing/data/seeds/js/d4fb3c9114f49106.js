var glob = NaN;

function foo(val) {
  glob = val;
}

__native_PrepareFunctionForOptimization(foo);
foo(NaN);

__native_OptimizeFunctionOnNextCall(foo);
foo(NaN);
assertEquals(NaN, glob);
assertOptimized(foo);

foo(42);
assertEquals(42, glob);
assertUnoptimized(foo);
