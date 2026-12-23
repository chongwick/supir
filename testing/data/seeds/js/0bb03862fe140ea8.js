var arr = [undefined];

function f() {
  assertEquals(0, arr.indexOf(undefined, -1));
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
