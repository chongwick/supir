function f() {
  g();
}

function g() {
  __native_DeoptimizeFunction(f);
}

function a() {
  b();
}

function b() {
  __native_DeoptimizeFunction(a);
}

__native_PrepareFunctionForOptimization(f);
f(); f();
__native_OptimizeFunctionOnNextCall(f);
f();
__native_PrepareFunctionForOptimization(a);
a(); a();
__native_OptimizeFunctionOnNextCall(a);
a();
for(var i = 0; i < 5; i++) {
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  f();
  __native_PrepareFunctionForOptimization(a);
  __native_OptimizeFunctionOnNextCall(a);
  a();
}
