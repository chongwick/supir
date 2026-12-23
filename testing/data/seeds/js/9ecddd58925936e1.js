let arr = [0.5];
function foo(a, b) {
  a + 0.5;
  if (b) {
    arr[0] = a;
  }
}
__native_PrepareFunctionForOptimization(foo);
foo(2.3, true);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo(undefined, true);
assertEquals(undefined, arr[0]);
