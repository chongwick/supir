function foo() {
  return bar();
}

function bar(a, b) {
  return a + b;
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
__native_PrepareFunctionForOptimization(bar);
__native_OptimizeFunctionOnNextCall(bar);
bar(2n, 2n);
assertTrue(Number.isNaN(foo()));
