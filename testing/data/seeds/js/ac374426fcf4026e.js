(async () => {
  // Will fail because of TDZ.
  assertThrowsAsync(__native_RuntimeEvaluateREPL('myLet; let myLet = 42;'));
  assertThrowsAsync(__native_RuntimeEvaluateREPL('myLet = 8;'));
  await __native_RuntimeEvaluateREPL('let myLet = 33;');
})().catch(e => {
  __native_AbortJS("Async test is failing");
});
