class A2 extends Object {
  constructor() {
    super();
    super();
  }
}

__native_PrepareFunctionForOptimization(A2);
assertThrows(() => new A2(), ReferenceError,
            "Super constructor may only be called once");
__native_OptimizeFunctionOnNextCall(A2);
assertThrows(() => new A2(), ReferenceError,
            "Super constructor may only be called once");
assertOptimized(A2);
