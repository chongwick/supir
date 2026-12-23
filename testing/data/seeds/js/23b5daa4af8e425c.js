function f() {
  Promise.prototype.then.call()
}


__native_PrepareFunctionForOptimization(f);
try {
  f();
} catch (e) {}
__native_OptimizeFunctionOnNextCall(f);
assertThrows(() => f(), TypeError);
