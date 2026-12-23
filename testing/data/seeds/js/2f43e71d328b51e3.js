function foo(x) {
  return Object.is((x ? -0 : NaN) - 0, -0);
}

let ignition = foo(true);
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
let turbofan = foo(true);
assertTrue(ignition);
assertTrue(turbofan);
