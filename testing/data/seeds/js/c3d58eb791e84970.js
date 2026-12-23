function __wrapTC(f, permissive = true) {
  try {
    return f();
  } catch (e) {
  }
}

function foo(x) {
  let v_nan = __wrapTC(() => Math.atanh(x));
  let v_undefined = __wrapTC();
  return [v_nan, v_undefined];
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
let r = foo(2);
assertEquals(NaN, r[0]);
assertEquals(undefined, r[1]);
