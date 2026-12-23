function f() {
  for (var i = 0; i < 10; i++) { if (i == 5) __native_OptimizeOsr(); }
  var xl = 4096;
  var z = i % xl;
}
__native_PrepareFunctionForOptimization(f);
f();
