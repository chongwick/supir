class A1 extends null {
  constructor() {
    super();
  }
}

__native_PrepareFunctionForOptimization(A1);
assertThrows(() => new A1(), TypeError,
            "Super constructor null of A1 is not a constructor");
__native_OptimizeFunctionOnNextCall(A1);
assertThrows(() => new A1(), TypeError,
            "Super constructor null of A1 is not a constructor");
assertOptimized(A1);
