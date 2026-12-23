class A {
  constructor() { }
}
class B extends A {
  constructor(call_super) {
    if (call_super) {
      super();
    }
  }
}

test = new B(1);
assertThrows(() => {new B(0)}, ReferenceError);

__native_PrepareFunctionForOptimization(B);
test = new B(1);
test = new B(1);
__native_OptimizeFunctionOnNextCall(B);
test = new B(1);
assertOptimized(B);
// Check that hole checks are handled correctly in optimized code.
assertThrows(() => {new B(0)}, ReferenceError);
assertOptimized(B);
