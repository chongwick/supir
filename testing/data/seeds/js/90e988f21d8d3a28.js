let holey_double_arr = [1.1, , 3.3];

let u;
function load_for_return(i) {
  u = undefined;
  return holey_double_arr[i] === u;
}

__native_PrepareFunctionForOptimization(load_for_return);
assertEquals(false, load_for_return(0));
assertEquals(true, load_for_return(1));
__native_OptimizeFunctionOnNextCall(load_for_return);
assertEquals(false, load_for_return(0));
assertEquals(true, load_for_return(1));
assertOptimized(load_for_return);
