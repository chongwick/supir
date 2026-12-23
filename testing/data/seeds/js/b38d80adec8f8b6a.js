class C1 extends String {
  constructor() {
    super();
    assertEquals(0, super.length);
  }
}

__native_PrepareFunctionForOptimization(C1);
new C1();

__native_OptimizeFunctionOnNextCall(C1);
new C1();
