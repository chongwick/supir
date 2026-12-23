a = {
  y: 1.5
};
a.y = 1093445778;
b = a.y;
c = {
  y: {}
};

function f() {
  return {y: b};
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
assertEquals(f().y, 1093445778);
