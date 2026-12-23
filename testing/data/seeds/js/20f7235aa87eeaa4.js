function test_push(o) {
  o.push(1);
}

__native_PrepareFunctionForOptimization(test_push);
test_push([{}]);
__native_OptimizeMaglevOnNextCall(test_push);
Object.defineProperty(Array.prototype, 1, {get(){}});
assertThrows(()=>test_push([{}]));
