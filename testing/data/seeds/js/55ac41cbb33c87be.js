const v = [];
function foo() {
  Int8Array.prototype.values.call([v]);
}

__native_PrepareFunctionForOptimization(foo);
assertThrows(foo, TypeError);
assertThrows(foo, TypeError);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo, TypeError);
