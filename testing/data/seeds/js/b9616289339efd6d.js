let f64 = new Float64Array(1);
f64[0] = 4;

function foo() {
  let x = Math.sqrt(f64[0]);
  let arr = new Array(x);
  let iter = arr.values();
  return iter.next();
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
assertOptimized(foo);

// Triggering deopt
f64[0] = 2.26; // not a perfect square
assertThrows(() => foo(), RangeError, "Invalid array length");
assertUnoptimized(foo);
