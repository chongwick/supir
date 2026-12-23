function f() {
  for (var i = 0; i < 3; ++i) {
    if (i == 1) {
      __native_OptimizeOsr();
      break;  // Trigger next loop.
    }
  }
  while (true) {
    throw "no loop, thank you";
  }
}
__native_PrepareFunctionForOptimization(f);
assertThrows(f);
