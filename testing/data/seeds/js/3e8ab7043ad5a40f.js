__native_RuntimeEvaluateREPL("let x = 1;");
__native_RuntimeEvaluateREPL(`
  let x = 2;
  let resolved = eval("x");
  assertEquals(2, resolved);
`);
