function f() {
  try {
    throw "boom";
  } catch(e) {
    __native__DeoptimizeNow();
  }
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
