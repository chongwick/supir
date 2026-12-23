function foo(x) {
  return BigInt(x);
}

function bar() {
  for (let i = 0; i < 1; ++i) {
    // The empty closure weakens the range of {i} to infinity in several
    // iterations.
    function t() { }
    foo(i);
  }
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
