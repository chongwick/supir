function f(k, a, b) {
  // Create control flow for a.foo.  Control flow resolution will
  // be generated as a part of a gap move. Gap move operate on immediates as
  // a.foo is a CONSTANT_FUNCTION.
  var x = k ? a.foo : a.foo;
  return x.prototype;
};
__native_PrepareFunctionForOptimization(f);
var a = {};

// Make sure that foo is a CONSTANT_FUNCTION in new space.
a.foo = function() {
  return function() {};
}();

// Ensure that both branches of ternary operator have monomorphic type feedback.
f(true, a, a);
f(true, a, a);
f(false, a, a);
f(false, a, a);
__native_OptimizeFunctionOnNextCall(f);
f(true, a, a);
