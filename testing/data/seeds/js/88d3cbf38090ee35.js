function make_array(x, y) {
  return new Array(x, y);
}

function foo(arr, y, z) {
  // Makes the truncation pass run.
  z | 1;
  // Peeling this loop reruns the optimizer after `make_array` is inlined.
  for (let i = 0; i < 3; i++) {
    __native_AssertPeeled();
  }
  let x = arr.length + 2;
  // Tags `x` as a Smi.
  make_array(x, y);
  // The new length is CSE'd with `x`, and its Smi tagging with the one above,
  // so the AssumeType that records it as a Smi is its last use.
  return arr.push(1, 2);
}

__native_PrepareFunctionForOptimization(make_array);
__native_PrepareFunctionForOptimization(foo);
assertEquals(2, foo([], 0, 0));
__native_OptimizeFunctionOnNextCall(foo);
let arr = [];
assertEquals(2, foo(arr, 0, 0));
assertEquals([1, 2], arr);
