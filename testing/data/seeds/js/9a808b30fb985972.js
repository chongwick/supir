function alloc() {
  return [1, {x: 42.27}, 3, 'abc'];
}

__native_PrepareFunctionForOptimization(alloc);
assertEquals([1, {x : 42.27}, 3, "abc"], alloc());
__native_OptimizeMaglevOnNextCall(alloc);
assertEquals([1, {x : 42.27}, 3, "abc"], alloc());
__native_OptimizeFunctionOnNextCall(alloc);
assertEquals([1, {x : 42.27}, 3, "abc"], alloc());
assertOptimized(alloc);
