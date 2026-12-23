function baz(deopt) {
  if (deopt) {
    bar.arguments[0][3] += 10;
  }
}
__native_NeverOptimizeFunction(baz);

function bar(arr, deopt) {
  baz(deopt);
}

function get_const() {
  return 3;
}

function foo(x, deopt) {
  let arr = [0, 2, 4, x, 16, 32];
  __native_AssertEscapeAnalysisElided(arr);
  let index = get_const();
  bar(arr, deopt);
  index | 0; // Making sure that {index} is a known-smi during graph building.

  // The following load has a seemingly non-constant index, but after inlining
  // and constant-folding has happened, it should have a constant index and thus
  // it shouldn't prevent escape analysis.
  let ret = arr[index];
  return ret;
}

__native_PrepareFunctionForOptimization(get_const);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals(8, foo(8, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(8, foo(8, false));
assertOptimized(foo);

// Triggering deopt.
assertEquals(8+10, foo(8, true));
assertUnoptimized(foo);
