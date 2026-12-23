function f() {
  for (let v6 = 0; v6 < 10; v6++) {
    ~v6;
    let obj = { enumerable: true, value: v6 };
    Object.defineProperty(Float64Array, 2, obj);
    v6 %= v6;
  }
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeMaglevOnNextCall(f);
f();
