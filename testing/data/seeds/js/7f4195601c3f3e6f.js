function f() {
  g();
  h();
}

function g() {
  __native_DeoptimizeFunction(f);
}

function h() {
  __native_DeoptimizeFunction(f);
}

__native_PrepareFunctionForOptimization(f);
f(); f();
__native_OptimizeFunctionOnNextCall(f);
f();
