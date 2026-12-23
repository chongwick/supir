var upperStart = "A".charCodeAt();
var upperEnd = "Z".charCodeAt();
var lowerStart = "a".charCodeAt();
var lowerEnd = "z".charCodeAt(0);

function foo(a) {
  if (upperStart <= a && a <= upperEnd) {
    return a + lowerEnd - lowerStart;
  }
  return a;
}

__native_PrepareFunctionForOptimization(foo);
foo(75);
__native_OptimizeFunctionOnNextCall(foo);
foo(65);
