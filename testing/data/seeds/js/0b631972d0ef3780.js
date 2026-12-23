function test(start) {
  if (true) {
    for (var i = start; i < 10; i++) { }
  }
  for (var i = start; i < 10; i++) { }
}

__native_PrepareFunctionForOptimization(test);

var n = 3;

for (var i = 0; i < n; ++i) {
  test(0);
}

__native_OptimizeFunctionOnNextCall(test);
test(0);
