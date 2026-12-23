function foo(r) {
  return r.finally();
}

const resolution = Promise.resolve();
foo(resolution);

function bar() {
  try {
    foo(undefined);
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(bar);
bar();
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
