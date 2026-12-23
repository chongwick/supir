function foo() {
  class c {
    static get [v = 0]() {}
  }
}

__native_PrepareFunctionForOptimization(foo);
assertThrows(foo, ReferenceError);
assertThrows(foo, ReferenceError);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo, ReferenceError);
