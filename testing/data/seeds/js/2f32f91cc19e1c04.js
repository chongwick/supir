function f() {
  var sum = 0;
  while (1) {
    for (var j = 0; j < 200; j -=  j) {
      sum = sum + 1;
      __native_OptimizeOsr();
      if (sum == 2) return;
      __native_PrepareFunctionForOptimization(f);
    }
  }
  return sum;
}

__native_PrepareFunctionForOptimization(f);
f();
