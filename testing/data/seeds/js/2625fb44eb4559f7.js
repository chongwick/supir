function foo(f, permissive = true) {
    return f();
}
function bar(x) {
  let y = foo(() => (x ? 1 : 0x80000000) | 0);
}

__native_PrepareFunctionForOptimization(bar);
bar();
__native_OptimizeMaglevOnNextCall(bar);
bar();
