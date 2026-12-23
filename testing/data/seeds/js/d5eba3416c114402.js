function foo(optimized) {
  class C {
    ['h']() {}
  }
  let h = C.prototype.h;
  h.bind();
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
