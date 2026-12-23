class A3 extends Object {
  constructor() {}
}

__native_PrepareFunctionForOptimization(A3);
assertThrows(() => new A3(), ReferenceError,
            "Must call super constructor in derived class before " +
            "accessing 'this' or returning from derived constructor");
__native_OptimizeFunctionOnNextCall(A3);
assertThrows(() => new A3(), ReferenceError,
            "Must call super constructor in derived class before " +
            "accessing 'this' or returning from derived constructor");
assertOptimized(A3);
