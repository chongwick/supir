class A {
  constructor() { }
}
class B extends A {
  constructor(call_super) {
    super();
    if (call_super) {
      super();
    }
  }
}
// No feedback case
test = new B(0);
assertThrows(() => {new B(1)}, ReferenceError);

// Ensure Feedback
__native_PrepareFunctionForOptimization(B);
__native_EnsureFeedbackVectorForFunction(A);
test = new B(0);
test = new B(0);
assertThrows(() => {new B(1)}, ReferenceError);
assertThrows(() => {new B(1)}, ReferenceError);
__native_OptimizeFunctionOnNextCall(B);
test = new B(0);
assertOptimized(B);
// Check that hole checks are handled correctly in optimized code.
assertThrows(() => {new B(1)}, ReferenceError);
assertOptimized(B);
