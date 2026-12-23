function get_const() {
  return 3;
}

let glob_obj = { x : 42 }
glob_obj.x = 17; // Non-const Smi field.

function foo(x, deopt) {
  let arr = [0, 2, 4, x, 16, 32];
  let index = get_const();

  // Storing {index} to a Smi field so that we'll insert an UnsafeSmiUntag when
  // using it as an array index rather than a CheckedSmiUntag or a
  // CheckedObjectToIndex.
  glob_obj.x = index;
  return arr[index];
}

__native_PrepareFunctionForOptimization(get_const);
__native_PrepareFunctionForOptimization(foo);
assertEquals(8, foo(8, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(8, foo(8, false));
assertOptimized(foo);
