for (let k = 0; k < 25; k++) {
  const fn = new Function(
      'x', 'const c' + k + ' = String.fromCharCode(x); return c' + k + ';');
  __native_PrepareFunctionForOptimization(fn);
  fn(65);
  fn(66);
  __native_OptimizeFunctionOnNextCall(fn);
  fn(65);
  const res = fn({
    valueOf() {
      return 67;
    }
  });
  assertEquals('C', res);
}
