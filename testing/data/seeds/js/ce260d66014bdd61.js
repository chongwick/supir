r = [
  14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14,
  14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14
];

function f() {
  r2 = r.map(function(y) {
    return y / 64;
  });
  assertTrue(r2[0] < 1);
};
__native_PrepareFunctionForOptimization(f);
for (let i = 0; i < 1000; ++i) f();
for (let i = 0; i < 1000; ++i) f();
__native_OptimizeFunctionOnNextCall(f);
for (let i = 0; i < 1000; ++i) f();
