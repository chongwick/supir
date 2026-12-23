function f(a,b) {
  let t = a >= b;
  while (t != 0) {
    a = a | (b - a);
    let unused = a >= b;
    t = a < b;
  }
}
function test() {
  f(Infinity,1);
  f(undefined, undefined);
}

// Trigger TurboFan compilation
__native_PrepareFunctionForOptimization(test);
__native_PrepareFunctionForOptimization(f);
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
