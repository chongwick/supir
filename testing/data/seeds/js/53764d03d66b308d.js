function f(x) {
  try {
    let acc = 0;
    const inner = elem => {
      acc += elem + x;
    };
    [4294967295].forEach(inner);
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(f);
f(3);
f(3);
__native_OptimizeFunctionOnNextCall(f);
f();
