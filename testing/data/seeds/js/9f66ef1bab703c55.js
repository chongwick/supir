function bar() {
  String.prototype.startsWith.apply();
}

__native_PrepareFunctionForOptimization(bar);
assertThrows(bar, TypeError);
assertThrows(bar, TypeError);
__native_OptimizeFunctionOnNextCall(bar);
assertThrows(bar, TypeError);
__native_PrepareFunctionForOptimization(bar);
__native_OptimizeFunctionOnNextCall(bar);
assertThrows(bar, TypeError);
assertOptimized(bar);
