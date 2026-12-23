function foo() {}
function bar(...args) {
  foo.apply(...args);
}

__native_PrepareFunctionForOptimization(bar);
assertThrows('bar(2,3,4)');
assertThrows('bar(2,3,4)');
__native_OptimizeMaglevOnNextCall(bar);
assertThrows('bar(2,3,4)');
