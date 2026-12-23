globalThis.g = 1.5;

function foo(arr) {
  let x = arr.length + 2;
  globalThis.g = x;
  return arr.push(1, 2);
}

__native_PrepareFunctionForOptimization(foo);
let a1 = [1];
assertEquals(3, foo(a1));
assertEquals([1, 1, 2], a1);
assertEquals(3, foo([1]));

delete globalThis.g;
globalThis.g = 1.5;
globalThis.g = 2.5;

__native_OptimizeMaglevOnNextCall(foo);
let a2 = [1];
assertEquals(3, foo(a2));
assertEquals([1, 1, 2], a2);
assertEquals(3, globalThis.g);
assertUnoptimized(foo);
