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

let glob_obj = { x : 42 }
glob_obj.x = 17; // Non-const Smi field.

function foo(x, deopt) {
  let arr = [0, 2, 4, x, 16, 32];
  __native_AssertEscapeAnalysisElided(arr);
  let index = get_const();
  bar(arr, deopt);

  // Storing {index} to a Smi field so that we'll insert an UnsafeSmiUntag when
  // using it as an array index rather than a CheckedSmiUntag or a
  // CheckedObjectToIndex.
  glob_obj.x = index;
  return arr[index];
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
