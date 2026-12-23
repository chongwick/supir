function f(value) {
  return value.x === 'abc';
}

let o1 = { x : 'abc' };
let o2 = { y : 'no' };

__native_PrepareFunctionForOptimization(f);
f(o1);
f(o2);
f(4);
// The feedback of `f` now contains 2 kNotFound maps (one for `o2`'s map, and
// one for HeapNumber map).

__native_OptimizeMaglevOnNextCall(f);
assertEquals(f(4), false);
assertOptimized(f);
