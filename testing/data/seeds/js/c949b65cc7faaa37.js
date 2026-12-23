var non_const_true = true;

function f() {
  return non_const_true || true && g();
};
__native_PrepareFunctionForOptimization(f);
function g() {
  for (;;) {}
}

assertTrue(f());
assertTrue(f());
__native_OptimizeFunctionOnNextCall(f);
assertTrue(f());
