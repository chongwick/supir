function f() {
  var accumulator = false;
  for (var i = 0; i < 4; i++) {
    accumulator = accumulator.hasOwnProperty(3);
    if (i === 1) __native_OptimizeOsr();
  }
}

__native_PrepareFunctionForOptimization(f);
f();
