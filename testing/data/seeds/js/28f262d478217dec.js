function thrower() {
  try {
    Proxy(Proxy, Object());
  } catch(e) {}
}

function f() {
  const a = [f, f];
  function cmp(x, y) {
    thrower();
    return y;
  }
  a.sort(cmp);
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
