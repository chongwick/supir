var a = [0];
function bar(x) {
  return x;
}
function foo() {
  return a.reduce(bar);
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo());
assertEquals(0, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo());
