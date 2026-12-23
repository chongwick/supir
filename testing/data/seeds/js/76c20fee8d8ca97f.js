(function TestDeepFunctionPrototypeCallReduction() {
  const c = Function.prototype.call;
  const g = () => {};
  const f = eval(`(() => (i) => i ? 0 : c.call(${'c,'.repeat(25000)}g))()`);
  __native_PrepareFunctionForOptimization(f);
  f(0);
  __native_OptimizeMaglevOnNextCall(f, 'concurrent');
  f(1);
  __native_FinalizeOptimization();
})();
