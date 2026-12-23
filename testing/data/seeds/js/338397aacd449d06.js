function f(get, ...a) {
  for (let i = 0; i < 1000; i++) {
    if (i === 999) __native_OptimizeOsr();
    a.map(f);
  }
  return get();
}
__native_PrepareFunctionForOptimization(f);
assertThrows(f);
