function f2() {
  while (true){
    for (let i = 0; i < 5; i++) {
      __native_OptimizeOsr();
      eval();
    }
    break;
  }
  return 0;
}
__native_PrepareFunctionForOptimization(f2);

f2();
f2();
