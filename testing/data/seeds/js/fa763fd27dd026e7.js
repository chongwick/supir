(function() {
var A = {};

A[Symbol.hasInstance] = function(x) {
  return 1;
};

var a = {};

function foo(o) {
  return o instanceof A;
};
__native_PrepareFunctionForOptimization(foo);
foo(a);
foo(a);
assertSame(foo(a), true);
__native_OptimizeMaglevOnNextCall(foo);
assertSame(foo(a), true);
})();

(function() {
var A = {};

A[Symbol.hasInstance] = function(x) {
  __native_DeoptimizeFunction(foo);
  return 1;
};

var a = {};

function foo(o) {
  return o instanceof A;
};
__native_PrepareFunctionForOptimization(foo);
foo(a);
foo(a);
assertSame(foo(a), true);
__native_OptimizeMaglevOnNextCall(foo);
assertSame(foo(a), true);
})();
