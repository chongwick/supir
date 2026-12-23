function bar(a) {
  a[0] = 0;
  a[1] = 0;
}

var a = new Int32Array(2);
bar([1, 2, 3]);
function foo() {
  bar([1, 2, 3]);
  bar(a);
};
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo();
