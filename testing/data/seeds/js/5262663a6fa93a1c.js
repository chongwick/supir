function trigger(arr) {
  let phi1 = arr[1];
  let phi2 = arr[1];
  let x = 0;
  let i = 0;
  do {
    x = phi2 | 0;
    arr[2] = phi1;
    let old_phi1 = phi1;
    phi1 = arr[0];
    phi2 = old_phi1;
    i++;
  } while (i < 10000);
  return x;
}
let arr = [1.1, , 2.2];
__native_PrepareFunctionForOptimization(trigger);
trigger(arr);
trigger(arr);
__native_OptimizeFunctionOnNextCall(trigger);
trigger(arr);
