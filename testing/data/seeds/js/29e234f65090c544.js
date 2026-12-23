function f() {
  while (true) {
    try {
      __native_OptimizeOsr();
    } catch (e) {
      break;
    } finally {
      throw Error;
    }
  }
  for (let i = 0; i < 5; i++) {}
}

__native_PrepareFunctionForOptimization(f);
try {
  f();
} catch (e) {}
