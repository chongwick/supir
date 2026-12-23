(function ShortcutEmptyStringAddRight() {
  let ar = new Float32Array(1);
  function opt(i){
    return ar[i] + (NaN ? 0 : '');
  }
  __native_PrepareFunctionForOptimization(opt);
  ar[0] = 42;
  opt(1);
  __native_OptimizeFunctionOnNextCall(opt);
  assertEquals("42", opt(0));
})();

(function ShortcutiEmptyStringAddLeft() {
  let ar = new Float32Array(1);
  function opt(i){
    return (NaN ? 0 : '') + ar[i];
  }
  __native_PrepareFunctionForOptimization(opt);
  ar[0] = 42;
  opt(1);
  __native_OptimizeFunctionOnNextCall(opt);
  assertEquals("42", opt(0));
})();
