"use strict"

function f(c) {
  if (c) { throw new Error(); }
  throw new Error();
};

function Error()  {
  return arguments.length;
}

__native_PrepareFunctionForOptimization(f);
assertThrows(function() { f(true); });
assertThrows(function() { f(false); });
__native_OptimizeFunctionOnNextCall(f);
assertThrows(function() { f(true); });
