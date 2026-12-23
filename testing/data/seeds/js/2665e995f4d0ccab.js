function wrap(f) {
    return f();
}
function foo( a) {
  let x = wrap(() => a ? 3.35 : 4.59);
  let y = wrap(() => x & 255);
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
