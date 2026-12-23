function h(x) {
  return (x|0) && (1>>x == {})
}

function g() {
  return h(1)
};

function f() {
  return g(h({}))
};

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
