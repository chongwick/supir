function f(arr, i) {
  arr[i] = 50;
}

function boom(dummy) {
  var arr = new Array(10);
  f(arr, 10);
  if (dummy) {
    f(arr, -2147483648);
  }
};
__native_PrepareFunctionForOptimization(boom);
boom(false);
__native_OptimizeFunctionOnNextCall(boom);
boom(false);
