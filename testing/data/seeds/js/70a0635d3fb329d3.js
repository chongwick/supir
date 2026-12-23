const c = class C { };
function newC(arg1) {
  return Reflect.apply(c, arg1, arguments);
}
__native_PrepareFunctionForOptimization(newC);
assertThrows(newC, TypeError);
assertThrows(newC, TypeError);
__native_OptimizeFunctionOnNextCall(newC);
assertThrows(newC, TypeError);

// Check calling a class constructor with forwarded rest arguments to closure.
function newD(...args) {
  class D {}
  D(...args);
}
__native_PrepareFunctionForOptimization(newD);
assertThrows(newD, TypeError);
assertThrows(newD, TypeError);
__native_OptimizeFunctionOnNextCall(newD);
assertThrows(newD, TypeError);
