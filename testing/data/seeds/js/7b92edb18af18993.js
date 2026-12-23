function f(bias) {
  var sum = 0;
  for (var i = 0; i < 10; i++) {
    // The dead branch produces a soft deopt inside the loop.
    sum += (bias > 0 ? (i + bias) : i);
  }
  return sum;
}

__native_PrepareFunctionForOptimization(f);
f(0);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(45, f(0));
assertEquals(55, f(1));
