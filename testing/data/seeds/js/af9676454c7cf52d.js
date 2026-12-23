class C extends String {
  constructor() {
    super("bar");
    assertEquals(0, super.length);
  }
}

__native_PrepareFunctionForOptimization(C);
new C();
__native_OptimizeMaglevOnNextCall(C);
new C();
