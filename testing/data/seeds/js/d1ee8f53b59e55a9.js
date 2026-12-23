class C5 extends null {
  constructor() {
    return -100000000000.0;
  }
}

function g() {
  try {
    new C5();
  } catch {
    return 1;
  }
  return 2;
}

__native_PrepareFunctionForOptimization(g);
__native_PrepareFunctionForOptimization(C5);
assertEquals(g(), 1);
__native_OptimizeFunctionOnNextCall(g);
assertEquals(g(), 1);
