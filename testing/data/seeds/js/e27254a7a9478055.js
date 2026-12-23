function A() { }
__native_EnsureFeedbackVectorForFunction(A);
A.prototype.f = function() { }

function B() { }
__native_EnsureFeedbackVectorForFunction(B);

var o = new A();

// This function throws if o does not have an f property, and should not be
// inlined.
function g() { try { return o.f(); } finally { }}
__native_EnsureFeedbackVectorForFunction(g);

// This function should be optimized via OSR.
function h() {
  for (var i = 0; i < 10; i++) {
    __native_OptimizeOsr();
    __native_PrepareFunctionForOptimization(h);
  }
  g();
}
__native_PrepareFunctionForOptimization(h);

h();
o = new B();
assertThrows("h()");
