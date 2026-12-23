let callGC = function () {
  gc();
};

function f() {
  const o = {};
  for (let i = 0; i <= 1; ++i) {
    callGC();
    o.my_property = 2;  // Polymorphic store.
  }
}
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
