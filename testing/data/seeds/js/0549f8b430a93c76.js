function foo(a, b) {
  return a + "0123456789012";
}

__native_PrepareFunctionForOptimization(foo);
foo("a");
foo("a");
__native_OptimizeFunctionOnNextCall(foo);
foo("a");

var a = "a".repeat(__native_StringMaxLength());
assertThrows(function() { foo(a); }, RangeError);

__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(function() { foo(a); }, RangeError);

// Maglev deoptimizes on max string length
// assertOptimized(foo);
