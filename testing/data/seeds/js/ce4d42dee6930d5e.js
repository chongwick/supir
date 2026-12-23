function foo(a, b, c) {
  a.x = 42;
  b.y = 99; // Transitioning store
  c.x = 17;
  return a.x;
}

let o1 = { x : 27 };
let o2 = { x : 27 };

__native_PrepareFunctionForOptimization(foo);
assertEquals(17, foo(o1, o1, o1));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(17, foo(o2, o2, o2));
