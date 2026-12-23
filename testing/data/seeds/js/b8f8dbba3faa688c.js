function f1(a, i) {
  return a[i] + 0.5;
}
var arr = [,0.0,2.5];
__native_PrepareFunctionForOptimization(f1);
assertEquals(0.5, f1(arr, 1));
assertEquals(0.5, f1(arr, 1));
__native_OptimizeFunctionOnNextCall(f1);
assertEquals(0.5, f1(arr, 1));

// Trick crankshaft into accepting feedback with the array prototype
// map even though a call on that map was never made. optopush should
// refuse to inline the push call based on the danger that it's modifying
// the array prototype.
var push = Array.prototype.push;
var array_prototype = Array.prototype;

function optopush(a) {
  push.call(a, 1);
}

function foo() {
  optopush(array_prototype);
}

__native_PrepareFunctionForOptimization(foo);
optopush([]);
optopush([]);
optopush([]);
__native_OptimizeFunctionOnNextCall(foo);
foo();
assertEquals(1.5, f1(arr, 0));
