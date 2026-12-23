function f(a) {
  Math.imul(a);
}

x = { [Symbol.toPrimitive]: () => FAIL };
__native_PrepareFunctionForOptimization(f);
f(1);
f(1);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(() => f(x), ReferenceError);

function f(a) {
  Math.pow(a);
}

x = { [Symbol.toPrimitive]: () => FAIL };
__native_PrepareFunctionForOptimization(f);
f(1);
f(1);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(() => f(x), ReferenceError);

function f(a) {
  Math.atan2(a);
}

x = { [Symbol.toPrimitive]: () => FAIL };
__native_PrepareFunctionForOptimization(f);
f(1);
f(1);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(() => f(x), ReferenceError);
