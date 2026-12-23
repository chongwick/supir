function g() {
  ({}).a += '';
  if (false) eval();
}

function f() {
  g();
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
