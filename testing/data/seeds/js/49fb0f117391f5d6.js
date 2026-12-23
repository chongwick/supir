function A() {
  this.x = 0;
  for (var i = 0; i < max; ) {}
}
__native_EnsureFeedbackVectorForFunction(A);
function foo() {
  for (var i = 0; i < 1; i = 2) __native_OptimizeOsr();
  return new A();
}
__native_PrepareFunctionForOptimization(foo);
try { foo(); } catch (e) { }
