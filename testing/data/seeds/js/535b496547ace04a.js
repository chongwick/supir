function deferred_func() {
  class C {
    method1() {}
  }
}

let bound = (a => a).bind(this, 0);

function opt() {
  deferred_func.prototype;  // ReduceJSLoadNamed

  return bound();
};
__native_PrepareFunctionForOptimization(opt);
assertEquals(0, opt());
__native_OptimizeFunctionOnNextCall(opt);

assertEquals(0, opt());
