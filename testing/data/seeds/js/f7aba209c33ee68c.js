function f() {
  try {
    o;
  } catch (e) {
    return e;
  }
  return 0;
}

function deopt() {
  __native_DeoptimizeFunction(f);
  throw 42;
}

__native_NeverOptimizeFunction(deopt);

this.__defineGetter__("o", deopt );

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
assertEquals(42, f());
