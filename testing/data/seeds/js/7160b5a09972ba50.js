let holey_double_arr = [1.1, , 3.3];

function load_for_branch(i) {
  if (holey_double_arr[i] === undefined) {
    return 1;
  } else {
    return 2;
  }
}

__native_PrepareFunctionForOptimization(load_for_branch);
assertEquals(2, load_for_branch(0));
assertEquals(1, load_for_branch(1));
__native_OptimizeFunctionOnNextCall(load_for_branch);
assertEquals(2, load_for_branch(0));
assertEquals(1, load_for_branch(1));
assertOptimized(load_for_branch);
