function f() {
  const v2 = ['a', 'b', 'c'];
  for (let v3 = 0; v3 < 5; v3++) v2.sort(Array);
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
