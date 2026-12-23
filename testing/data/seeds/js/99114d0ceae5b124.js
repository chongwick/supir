function foo(a) {
  var sum = 0;
  for (var i = 0; i < 10; i++) {
    sum += a[i];

    if (i > 6) {
      sum -= a[i - 4];
      sum -= a[i - 5];
    }
  }
  return sum;
}
__native_PrepareFunctionForOptimization(foo);

var a = new Int32Array(10);

__native_PrepareFunctionForOptimization(foo);
foo(a);
foo(a);
__native_OptimizeFunctionOnNextCall(foo);
foo(a);
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo(a);
assertOptimized(foo);
