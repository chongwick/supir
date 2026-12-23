function wrap(f) { return f(); }

function make_f() {
  let x = 0;
  let setter = wrap(() => function (v) { x = v; });
  __native_PrepareFunctionForOptimization(setter);
  function f() {
    Array().join(), x, new Boolean();
    x = 0;
    setter(1);
    // Since x is a context slot and setter might alias it, Maglev should
    // invalidate its cache for x and reload it for the comparison.
    if (x !== 1) return 1;
    return 0;
  }
  __native_PrepareFunctionForOptimization(f);
  return f;
}

let f1 = make_f();
f1();
f1();
__native_OptimizeMaglevOnNextCall(f1);
if (f1() !== 0) throw new Error("Failed at final call");
