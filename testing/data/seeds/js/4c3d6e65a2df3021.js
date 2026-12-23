(function TestDeepNestedForEach() {
  let body = '';
  for (let i = 0; i < 250; i++) {
    body = `arr.forEach(() => { ${body} });`;
  }
  const f = new Function('arr', body);
  __native_PrepareFunctionForOptimization(f);
  f([1]);
  __native_OptimizeMaglevOnNextCall(f, 'concurrent');
  f([1]);
  __native_FinalizeOptimization();
})();

(function TestMutuallyRecursiveForEachClosures() {
  let f;
  for (let i = 0; i < 3; i++) {
    const prev = f, a = i ? [1] : [];
    f = () => a.forEach(() => prev());
  }
  __native_PrepareFunctionForOptimization(f);
  f();
  f();
  __native_OptimizeMaglevOnNextCall(f, 'concurrent');
  f();
  __native_FinalizeOptimization();
})();
