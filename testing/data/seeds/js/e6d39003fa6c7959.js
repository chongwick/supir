const names = Array.from({length: 32800}, (_, i) => 'v' + i);
const f = new Function(`
  var ${names.join(',')};
  if (false) { ${names.join(';')} }
  v32799 = 42;
  var s = 0;
  for (var i = 0; i < 2; i++) {
    if (i == 0) __native_OptimizeOsr();
    assertFalse(topFrameIsTurboFanned(__native_GetOptimizationStatus(f)));
    s += v32799;
  }
  return s;
`);
__native_PrepareFunctionForOptimization(f);

assertEquals(84, f());
