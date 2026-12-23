function f(o, newValue) {
  o.x = newValue;
}

let o1 = { x : '' };
let o2 = { a: 0, x : '' };
let o3 = { a: 0, x : '' };

__native_PrepareFunctionForOptimization(f);
f(o1, 0);
f(o2, 0);

__native_OptimizeMaglevOnNextCall(f);
f(o1, 1);
f(o3, 2);
assertEquals(1, o1.x);
assertEquals(2, o3.x);

assertMaglevved(f);

let o4 = {a: 0, b: 0, c: 0, x: 0};
f(o4, 3);
assertNotMaglevved(f);
assertEquals(3, o4.x);
