let hf_arr = [, 2.3, , 4.5];
hf_arr[1] = 4.5;

function foo(early_return) {
  let x = hf_arr[0];
  if (early_return) return;
  let arr = new Array(x);
  let iter = arr.values();
  return iter.next();
}

__native_PrepareFunctionForOptimization(foo);
foo(true);
hf_arr[0] = 4;
foo(false);

__native_OptimizeMaglevOnNextCall(foo);
foo(false);
assertOptimized(foo);

// Triggering deopt for a non-uint32 float64.
hf_arr[0] = 3.35;
assertThrows(() => foo(false), RangeError, "Invalid array length");
assertUnoptimized(foo);

// Reoptimizing.
hf_arr[0] = 4;

__native_OptimizeMaglevOnNextCall(foo);
foo(false);
assertOptimized(foo);

// Triggering deopt for a hole.
delete hf_arr[0];
foo(false);
assertUnoptimized(foo);

// (yes, there is a deopt loop)
