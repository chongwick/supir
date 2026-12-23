function f() {
  return { value: NaN };
}

__native_PrepareFunctionForOptimization(f);
f();
f();

let x = { value: "Y" };

__native_OptimizeFunctionOnNextCall(f);
f();
