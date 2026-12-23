function f() {
  let v8 = 0;
  let v9 = -1024;
  for (let i = 0; i < 5; i++) {
    const v23 = v8 - 55598 | 0;
    const v24 = v8 + 2147483647;
    v8 = v24 | f;
    v9 = ((v9 & v24) && v23) | 0;
  }
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeMaglevOnNextCall(f);
f();
