function wrap(f) {
  try {
    return f();
  } catch (e) {}
}

function bar(f) {
  try {
    wrap(f);
  } catch (e) {}
}

function foo() {
  for (let i = 0; i < 5; i++) {
    bar();
    const s = "p";
    s[4] |= i;
  }
}
__native_PrepareFunctionForOptimization(wrap);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo(foo());
__native_OptimizeFunctionOnNextCall(foo);
foo();
