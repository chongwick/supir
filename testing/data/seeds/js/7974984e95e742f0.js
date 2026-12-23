function f(primitive) {
  return primitive.__proto__;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(Symbol.prototype, f(Symbol()));
assertEquals(Symbol.prototype, f(Symbol()));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(Symbol.prototype, f(Symbol()));
