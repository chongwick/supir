var non_const_true = true;

function f() {
  return non_const_true || (f() = this);
}

__native_PrepareFunctionForOptimization(f);
assertTrue(f());
assertTrue(f());
__native_OptimizeFunctionOnNextCall(f);
assertTrue(f());
