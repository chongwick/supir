function helper(x) {
  return x;
}
function getFn() {
  return helper;
}
function id(o) {
  return o;
}

function f(arr, k) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    let v = id(arr[i]);
    let g = getFn();
    sum += k.y;
    sum += g(v);
  }
  return sum;
}

__native_PrepareFunctionForOptimization(helper);
__native_PrepareFunctionForOptimization(getFn);
__native_PrepareFunctionForOptimization(id);
__native_PrepareFunctionForOptimization(f);
const k = {y: 1};
assertEquals(9, f([1, 2, 3], k));
assertEquals(12, f([2, 3, 4], k));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(15, f([3, 4, 5], k));
// Deopt in the first (peeled) iteration: the frame must hold arr[0].
assertEquals(18, f([3, 4, 5], {z: 0, y: 2}));
