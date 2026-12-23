var a = [-0, 0];
var b;
function foo(a) {
  for (var i = 0; i < 2; ++i) {
    b = a[i];
  }
}
__native_PrepareFunctionForOptimization(foo);
foo(a);
foo(a);
__native_OptimizeFunctionOnNextCall(foo);
foo(a);
