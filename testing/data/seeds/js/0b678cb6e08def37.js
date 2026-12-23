let o1 = { x: 999 };
o1.y = 999;

// o2 will share map with o1 in its initial state
var o2 = { x: 1 };

function f() {
  return o2.x;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(1, f());
assertEquals(1, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1, f());

delete o2.x;
o2.x = 2;
assertEquals(2, f());
