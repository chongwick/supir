var global = true;
global = false;

function f() {
  return !global;
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
assertTrue(f());
