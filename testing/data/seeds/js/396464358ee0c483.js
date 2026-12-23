function foo(arr, index, val) {
  let x = arr.at();
  arr[index] = val;
}
function make_object_array() {
  return [null];
}
for (let i = 0; i < 20; i++) {
  let non_cow = ["c"];
  non_cow[0] = "a"; // Make it non-COW
  foo(non_cow, 0);
}
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
let cow = make_object_array();
foo(cow, 0, {});
__native_PrepareFunctionForOptimization(make_object_array);
make_object_array();
