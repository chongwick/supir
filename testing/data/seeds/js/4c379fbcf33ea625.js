const v0 = [-988625.4670131855];
v0[2] = v0;

const v1 = [-30777,-49785];

for (let v2 = 0; v2 < 5; v2++) {
  function f3() {
  }
  function f7(a8) {
    a8[1];
    a8.f = a8;
    a8.forEach(f3);
  }

  __native_PrepareFunctionForOptimization(f7);
  f7(v0);
  f7(v1);

  __native_OptimizeFunctionOnNextCall(f7);
}
