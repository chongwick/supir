var dothrow = false;

function g() {
  if (dothrow) throw 1;
}

function f(a) {
  try {
    g();
  } catch(e) {
    if (typeof e !== 'number' && e !== 1) throw e;
    return a[0];
  }
}

__native_NeverOptimizeFunction(g);
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
dothrow = true;
assertEquals(42, f([42]));
