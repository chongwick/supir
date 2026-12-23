let slot;
function foo() {
  let array = [0,-2147483649];
  [slot,] = array;
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
