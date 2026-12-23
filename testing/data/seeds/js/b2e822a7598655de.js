x = 1;
x = 2;
x = 3;

function f() {
  return x;
};
__native_PrepareFunctionForOptimization(f);
f();
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();

Object.defineProperty(this, 'x', {
  get: function() {
    return 100;
  }
});

assertEquals(100, f());
