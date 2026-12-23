var E = 'Σ';
var PI = 123;
function f() {
  print(E = 2, /b/.test(E) || /b/.test(E = 2));
  (E = 3) * PI;
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
