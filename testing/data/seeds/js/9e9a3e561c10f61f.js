var do_set = false;

__native_NeverOptimizeFunction(set_proto_elements);
function set_proto_elements() {
  if (do_set) Array.prototype[1] = 1.5;
}

function f(a, i) {
  set_proto_elements();
  return a[i] + 0.5;
};
__native_PrepareFunctionForOptimization(f);
var arr = [0.0, , 2.5];
assertEquals(0.5, f(arr, 0));
assertEquals(0.5, f(arr, 0));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(0.5, f(arr, 0));
do_set = true;
assertEquals(2, f(arr, 1));
