__native_RuntimeEvaluateREPL('let v1 = 0;');
__native_RuntimeEvaluateREPL('let v1 = 0; (() => { eval(""); v1--; })(); assertEquals(-1, v1);');

__native_RuntimeEvaluateREPL('let v2 = 10;');
__native_RuntimeEvaluateREPL(`
  let v2 = 10;
  function outer(code) {
    eval(code);
    function inner() {
      v2--;
      return v2;
    }
    return inner;
  }
  assertEquals(9, outer("")());
  assertEquals(9, v2);
  assertEquals(99, outer("var v2 = 100")());
  assertEquals(9, v2);
`);
