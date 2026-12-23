var a = [0, ""];
a[0] = 0;

function g(array) {
  array[1] = undefined;
}

function f() {
  g(function() {});
  g(a);
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
